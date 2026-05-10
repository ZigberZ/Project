declare enum Role {
    USER = "USER",
    ADMIN = "ADMIN"
}
export declare class CreateUserDto {
    email: string;
    password: string;
    role?: Role;
}
export {};
