FROM node:18-alpine

WORKDIR /app

# نسخ ملفات المشروع
COPY package*.json ./
COPY . .

# تثبيت dependencies
RUN npm install

# إنشاء مجلد public إذا لم يكن موجوداً
RUN mkdir -p public

# تعريض المنفذ
EXPOSE 3000

# تشغيل التطبيق
CMD ["node", "bot.js"]