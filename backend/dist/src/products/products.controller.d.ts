import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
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
    findAll(page?: string, limit?: string, search?: string, categoryId?: string): Promise<{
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
