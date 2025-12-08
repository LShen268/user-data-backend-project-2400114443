/* FILE: ROUTES/PRODUCTROUTES.JS */
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/authMiddleware');

// 1. LẤY DANH SÁCH (Public - Ai cũng xem được)
// GET /api/v1/products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ count: products.length, data: products });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. TẠO SẢN PHẨM (Admin only)
// POST /api/v1/products
router.post('/', protect, authorize('admin'), async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json({ message: "Tạo sản phẩm thành công", data: newProduct });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// 3. XÓA SẢN PHẨM (Admin only)
// DELETE /api/v1/products/:id
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//GET/api/v1/products?price[gte]=50000&sort=-price&page=1&limit=10
router.get('/', async (req, res) => {
    try {
//1. LỌC (FILTERING)
// Tạo bản sao của req.query
        const query0bj ={...req.query};
        const excludedFields = ['page', 'sort', 'limit', 'fields'];
// Xóa các trường đặc biệt khỏi query bj (chỉ giữ lại tiêu chí lọc dữ liệu)
        excludedFields.forEach(el => delete queryObj[el]);
// Chuyển đổi sang chuỗi 350N để xử lý toán tử ($gte, Sgt...)
        let queryStr = JSON.stringify(queryObj);
// Regex: Tìm gte, gt, lte, lt và thêm dầu 5 vào trước queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => $${match));
// Khởi tạo query (chưa thực thi ngay) let query Product.find(JSON.parse(queryStr));
// - 2. SẮP XẾP (SORTING)
        if (req.query.sort) {
        // URL: ?sort=-price, name (sắp xếp giảm dần giá, rồi đến tên)
        // Mongoose cần: '-price name'
            const sortBy = req.query.sort.split(',').join('');
            query = query.sort(sortBy);
        } else {
        // Mặc định: Mới nhất lên đầu
            query.sort('-createdAt'); query
        }
        // 3. CHỌN TRƯỜNG (FIELD LIMITING)
        if (req.query.fields) {
            const fields = req.query.fields.split(',').join('');
            query = query.select(fields);
        } else {
            query = query.select('v');
        }
        // - 4. PHÂN TRANG (PAGINATION)
        const page = req.query.page * 1 || 1; // Trang hiện tại (mặc định 1)
        const limit = req.query.limit * 1 || 10; // Số lượng mỗi trang (mặc định 10)
        const skip = (page - 1) * limit; // số lượng bỏ qua
        query = query.skip(skip).limit(limit);
        //- THỰC THỊ QUERY
        const products = await query;
        res.status(200).json({
            count: products.length,
            page: page,
            data: products
        });
        } catch (err) {
            res.status(500).json({ error: err.message});
        }
});
module.exports = router;