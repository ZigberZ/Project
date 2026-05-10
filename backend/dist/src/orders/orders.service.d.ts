import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
export declare class OrdersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createOrderDto: CreateOrderDto): Promise<{
        user: {
            id: string;
            email: string;
        };
        orderItems: ({
            product: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                description: string | null;
                price: import("@prisma/client/runtime").Decimal;
                stock: number;
                imageUrl: string | null;
                categoryId: string;
                createdAt: Date;
                updatedAt: Date;
            }, unknown> & {};
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            orderId: string;
            productId: string;
            quantity: number;
            price: import("@prisma/client/runtime").Decimal;
        }, unknown> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        userId: string;
        status: import(".prisma/client").OrderStatus;
        totalAmount: import("@prisma/client/runtime").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    findAll(userId?: string, page?: number, limit?: number): Promise<{
        orders: ({
            user: {
                id: string;
                email: string;
            };
            orderItems: ({
                product: import("@prisma/client/runtime").GetResult<{
                    id: string;
                    name: string;
                    description: string | null;
                    price: import("@prisma/client/runtime").Decimal;
                    stock: number;
                    imageUrl: string | null;
                    categoryId: string;
                    createdAt: Date;
                    updatedAt: Date;
                }, unknown> & {};
            } & import("@prisma/client/runtime").GetResult<{
                id: string;
                orderId: string;
                productId: string;
                quantity: number;
                price: import("@prisma/client/runtime").Decimal;
            }, unknown> & {})[];
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            userId: string;
            status: import(".prisma/client").OrderStatus;
            totalAmount: import("@prisma/client/runtime").Decimal;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {})[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<{
        user: {
            id: string;
            email: string;
        };
        orderItems: ({
            product: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                description: string | null;
                price: import("@prisma/client/runtime").Decimal;
                stock: number;
                imageUrl: string | null;
                categoryId: string;
                createdAt: Date;
                updatedAt: Date;
            }, unknown> & {};
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            orderId: string;
            productId: string;
            quantity: number;
            price: import("@prisma/client/runtime").Decimal;
        }, unknown> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        userId: string;
        status: import(".prisma/client").OrderStatus;
        totalAmount: import("@prisma/client/runtime").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    update(id: string, updateOrderDto: UpdateOrderDto): Promise<{
        user: {
            id: string;
            email: string;
        };
        orderItems: ({
            product: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                description: string | null;
                price: import("@prisma/client/runtime").Decimal;
                stock: number;
                imageUrl: string | null;
                categoryId: string;
                createdAt: Date;
                updatedAt: Date;
            }, unknown> & {};
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            orderId: string;
            productId: string;
            quantity: number;
            price: import("@prisma/client/runtime").Decimal;
        }, unknown> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        userId: string;
        status: import(".prisma/client").OrderStatus;
        totalAmount: import("@prisma/client/runtime").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    remove(id: string): Promise<{
        user: {
            id: string;
            email: string;
        };
        orderItems: ({
            product: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                description: string | null;
                price: import("@prisma/client/runtime").Decimal;
                stock: number;
                imageUrl: string | null;
                categoryId: string;
                createdAt: Date;
                updatedAt: Date;
            }, unknown> & {};
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            orderId: string;
            productId: string;
            quantity: number;
            price: import("@prisma/client/runtime").Decimal;
        }, unknown> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        userId: string;
        status: import(".prisma/client").OrderStatus;
        totalAmount: import("@prisma/client/runtime").Decimal;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
}
