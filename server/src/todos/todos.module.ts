import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';
import { Todo, ToDoSchema } from './entities/todo.entity'; 

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Todo.name, schema: ToDoSchema }]), 
  ],
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}
