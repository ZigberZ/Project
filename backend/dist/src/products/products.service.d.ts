import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createProductDto: CreateProductDto): Promise<{
        category: import("@prisma/client/runtime").GetResult<{
            id: string;
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        description: string | null;
        price: import("@prisma/client/runtime").Decimal;
        stock: number;
        imageUrl: string | null;
        categoryId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    findAll(page?: number, limit?: number, search?: string, categoryId?: string): Promise<{
        products: ({
            category: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                slug: string;
                createdAt: Date;
                updatedAt: Date;
            }, unknown> & {};
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            name: string;
            description: string | null;
            price: import("@prisma/client/runtime").Decimal;
            stock: number;
            imageUrl: string | null;
            categoryId: string;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {})[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<{
        category: import("@prisma/client/runtime").GetResult<{
            id: string;
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        description: string | null;
        price: import("@prisma/client/runtime").Decimal;
        stock: number;
        imageUrl: string | null;
        categoryId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    update(id: string, updateProductDto: UpdateProductDto): Promise<{
        category: import("@prisma/client/runtime").GetResult<{
            id: string;
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        description: string | null;
        price: import("@prisma/client/runtime").Decimal;
        stock: number;
        imageUrl: string | null;
        categoryId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    remove(id: string): Promise<{
        category: import("@prisma/client/runtime").GetResult<{
            id: string;
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
        }, unknown> & {};
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        description: string | null;
        price: import("@prisma/client/runtime").Decimal;
        stock: number;
        imageUrl: string | null;
        categoryId: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
}
