
const express = require('express');
const router = express.Router(); 
const User = require('../models/User'); // Import Model User (Đảm bảo đường dẫn này là chính xác)

// // 1. ENDPOINT: TẠO NGƯỜI DÙNG (CREATE)
// // Phương thức: POST | Đường dẫn cuối cùng: /
router.post('/', async (req, res) => {
    try {
        // Ghi chú: Tạo một User mới dựa trên Schema đã định nghĩa
        const newUser = await User.create(req.body);

        // Trả về 201 Created và dữ liệu user vừa tạo
        res.status(201).json({
            message: "Tạo User thành công!",
            data: newUser
        });
    } catch (err) {
        // Xử lý lỗi validation hoặc lỗi trùng lặp
        res.status(400).json({
            message: "Tạo User thất bại",
            error: err.message
        });
    }
});

// // 2. ENDPOINT: LẤY DANH SÁCH NGƯỜI DÙNG (READ ALL)
// // Phương thức: GET | Đường dẫn cuối cùng: /
router.get('/', async (req, res) => {
    try {
        // Ghi chú: Dùng Mongoose Model. User.find({}) tìm tất cả tài liệu
        const users = await User.find();

        // Trả về 200 OK và toàn bộ danh sách users
        res.status(200).json({
            message: "Lấy danh sách Users thành công",
            count: users.length,
            data: users
        });
    } catch (err) {
        // Lỗi Server/CSDL
        res.status(500).json({
            message: "Lỗi Server",
            error: err.message
        });
    }
});

// // 3. ENDPOINT: LẤY CHI TIẾT NGƯỜI DÙNG (READ ONE)
// // Phương thức: GET | Đường dẫn cuối cùng: /:id
router.get('/:id', async (req, res) => {
    try {
        // Ghi chú: Lấy ID từ URL (req.params.id)
        const userId = req.params.id;
        const user = await User.findById(userId);

        if (!user) {
            // Nếu không tìm thấy user, trả về 404
            return res.status(404).json({ message: `Không tìm thấy User với ID: ${userId}` });
        }

        // Trả về 200 OK và dữ liệu user tìm thấy
        res.status(200).json({
            message: "Tìm thấy User",
            data: user
        });
    } catch (err) {
        // Lỗi Server/CSDL (ví dụ: ID không đúng định dạng Mongoose ObjectId)
        res.status(500).json({
            message: "Lỗi Server",
            error: err.message
        });
    }
});

// // 4. ENDPOINT: CẬP NHẬT NGƯỜI DÙNG (UPDATE)
// // Phương thức: PUT/PATCH | Đường dẫn cuối cùng: /:id
router.put('/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const updateData = req.body;

        // { new: true } để trả về tài liệu sau khi đã cập nhật
        const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true, runValidators: true }); // Thêm runValidators: true để chạy validation

        if (!updatedUser) {
            return res.status(404).json({ message: `Không tìm thấy User với ID: ${userId}` });
        }

        res.status(200).json({
            message: `Cập nhật User ID ${userId} thành công`,
            data: updatedUser
        });
    } catch (err) {
        // Lỗi 400 thường là lỗi validation (dữ liệu cập nhật không hợp lệ)
        res.status(400).json({
            message: "Cập nhật thất bại",
            error: err.message
        });
    }
});

// // 5. ENDPOINT: XÓA NGƯỜI DÙNG (DELETE)
// // Phương thức: DELETE | Đường dẫn cuối cùng: /:id
router.delete('/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({ message: `Không tìm thấy User với ID: ${userId}` });
        }

        // Chuẩn RESTful trả về 204 No Content khi xóa thành công
        res.status(204).send();

    } catch (err) {
        // Lỗi Server/CSDL
        res.status(500).json({
            message: "Lỗi Server",
            error: err.message
        });
    }
});

// BẮT BUỘC: Export đối tượng router để index.js có thể sử dụng
module.exports = router;