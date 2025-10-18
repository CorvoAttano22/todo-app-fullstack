import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TodoDocument = Todo & Document;

@Schema({
  toJSON: {
    virtuals: true,
    versionKey: false,
    transform: (_doc, ret: any) => {
      ret.id = ret._id.toString();
      delete ret._id;
      return ret;
    },
  },
})
export class Todo {
  _id: Types.ObjectId; // actual DB field
  id: string; // virtual for JSON output

  @Prop({ required: true })
  title: string;

  @Prop({ default: false })
  completed: boolean;
}

export const ToDoSchema = SchemaFactory.createForClass(Todo);
