"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Начинаем заполнение базы данных...');
    const electronics = await prisma.category.create({
        data: {
            name: 'Электроника',
            slug: 'electronics',
        },
    });
    const clothing = await prisma.category.create({
        data: {
            name: 'Одежда',
            slug: 'clothing',
        },
    });
    const books = await prisma.category.create({
        data: {
            name: 'Книги',
            slug: 'books',
        },
    });
    console.log('Категории созданы');
    await prisma.product.createMany({
        data: [
            {
                name: 'Смартфон iPhone 15',
                description: 'Последний модель iPhone с передовыми технологиями',
                price: 999.99,
                stock: 50,
                imageUrl: 'https://example.com/iphone15.jpg',
                categoryId: electronics.id,
            },
            {
                name: 'Ноутбук MacBook Pro',
                description: 'Мощный ноутбук для профессионалов',
                price: 1999.99,
                stock: 25,
                imageUrl: 'https://example.com/macbook.jpg',
                categoryId: electronics.id,
            },
            {
                name: 'Футболка Premium',
                description: 'Качественная хлопковая футболка',
                price: 29.99,
                stock: 100,
                imageUrl: 'https://example.com/tshirt.jpg',
                categoryId: clothing.id,
            },
            {
                name: 'Джинсы Classic',
                description: 'Классические джинсы прямого кроя',
                price: 79.99,
                stock: 75,
                imageUrl: 'https://example.com/jeans.jpg',
                categoryId: clothing.id,
            },
            {
                name: 'Программирование на Python',
                description: 'Учебник по программированию на Python для начинающих',
                price: 39.99,
                stock: 200,
                imageUrl: 'https://example.com/python-book.jpg',
                categoryId: books.id,
            },
            {
                name: 'Война и мир',
                description: 'Роман-эпопея Льва Толстого',
                price: 19.99,
                stock: 150,
                imageUrl: 'https://example.com/war-peace.jpg',
                categoryId: books.id,
            },
        ],
    });
    console.log('Продукты созданы');
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    const hashedUserPassword = await bcrypt.hash('user123', 10);
    const admin = await prisma.user.create({
        data: {
            email: 'admin@example.com',
            passwordHash: hashedAdminPassword,
            role: 'ADMIN',
        },
    });
    const user = await prisma.user.create({
        data: {
            email: 'user@example.com',
            passwordHash: hashedUserPassword,
            role: 'USER',
        },
    });
    console.log('Пользователи созданы');
    const products = await prisma.product.findMany({
        take: 2,
    });
    if (products.length >= 2) {
        const totalAmount = products[0].price.toNumber() * 2 + products[1].price.toNumber();
        const order = await prisma.order.create({
            data: {
                userId: user.id,
                status: 'PENDING',
                totalAmount: totalAmount,
                orderItems: {
                    create: [
                        {
                            productId: products[0].id,
                            quantity: 2,
                            price: products[0].price,
                        },
                        {
                            productId: products[1].id,
                            quantity: 1,
                            price: products[1].price,
                        },
                    ],
                },
            },
        });
        console.log('Тестовый заказ создан');
    }
    console.log('База данных успешно заполнена!');
    console.log('Администратор: admin@example.com / admin123');
    console.log('Пользователь: user@example.com / user123');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map