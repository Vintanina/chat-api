import { IsString, IsInt } from "class-validator";

export class SendMessageDto {
    @IsInt() roomId: number;
    @IsString() content: string;
}