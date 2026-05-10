import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    create(createCategoryDto: CreateCategoryDto): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        slug: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    findAll(): Promise<({
        _count: {
            products: number;
        };
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        slug: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {})[]>;
    findOne(id: string): Promise<{
        products: (import("@prisma/client/runtime").GetResult<{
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
        _count: {
            products: number;
        };
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        slug: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        slug: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
    remove(id: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        slug: string;
        createdAt: Date;
        updatedAt: Date;
    }, unknown> & {}>;
}
