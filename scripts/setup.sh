#!/bin/bash

echo "🚀 Thiết lập ứng dụng SendGrid Email Service..."

# Kiểm tra Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js không được cài đặt. Hãy cài đặt Node.js trước."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Kiểm tra npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm không được cài đặt. Hãy cài đặt npm trước."
    exit 1
fi

echo "✅ npm version: $(npm --version)"

# Cài đặt dependencies
echo "📦 Đang cài đặt dependencies..."
npm install

# Kiểm tra file .env
if [ ! -f .env ]; then
    echo "📝 Tạo file .env từ file mẫu..."
    cp env.example .env
    echo "⚠️  Hãy cập nhật file .env với thông tin SendGrid của bạn!"
    echo "   - SENDGRID_API_KEY: API key từ SendGrid"
    echo "   - FROM_EMAIL: Email sender đã được verify"
    echo "   - TO_EMAIL: Email nhận test"
else
    echo "✅ File .env đã tồn tại"
fi

echo ""
echo "🎉 Thiết lập hoàn tất!"
echo ""
echo "📋 Các bước tiếp theo:"
echo "1. Cập nhật file .env với API key SendGrid của bạn"
echo "2. Chạy ứng dụng: npm run dev"
echo "3. Test API tại: http://localhost:3000"
echo ""
echo "📚 Xem README.md để biết thêm chi tiết"
