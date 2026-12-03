import mongoose from "mongoose";

const bookmarkSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    title: {
      type: String,
      maxLength: 100,
    },
    url: {
      type: String,
      required: [true, "URL is a required field"],
    },
    description: String,
    folder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Folder",
      default: null,
    },
    tags: {
      type: [
        {
          name: {
            type: String,
            trim: true,
          },
        },
      ],
      default: undefined,
    },
  },
  { timestamps: true },
);

const Bookmark = mongoose.model("Bookmark", bookmarkSchema);

export default Bookmark;
