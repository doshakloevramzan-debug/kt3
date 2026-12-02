import mongoose, { model } from "mongoose";

const episodeSchema = new mongoose.Schema({
  id: {
    type: String,
    required: [true, "ID эпизода не может быть пустым"],
    trim: true,
  },
  title: {
    type: String,
    required: [true, "Название эпизода не может быть пустым"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Описание эпизода не может быть пустым"],
    trim: true,
  },
  cover: {
    type: String,
    required: [true, "Обложка эпизода не может быть пустой"],
    trim: true,
  },
  audioUrl: {
    type: String,
    required: [true, "Ссылка на аудио не может быть пустой"],
    trim: true,
  },
  duration: {
    type: Number,
    required: [true, "Длительность эпизода не может быть пустой"],
    min: 0,
  },
  userId: {
    type: Number, 
    required: [true, "ID пользователя не может быть пустым"],
  },
});

export default mongoose.model("Episode", episodeSchema);
