import {IsString, MinLength } from "class-validator";

export class CreateCarDto{
    // {message: `The brand most be a cool string`}
    @IsString( )
    readonly brand!: string;

    @IsString()
    // @MinLength(3)
    readonly model!: string;
}