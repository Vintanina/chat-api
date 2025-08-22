import { Message } from "src/chat/entities/message.entity";
import { Room } from "src/chat/entities/room.entity";
import { Column, CreateDateColumn, Entity, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({unique: true})
    username: string;

    @Column({unique: true})
    email: string;

    @Column()
    password: string;

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => Message, message => message.user)
    messages: Message[];

    @ManyToMany(() => Room, room => room.users)
    rooms: Room[];
}