import Bookmark from "../models/Bookmark.js";
import { checkDuplicateBookmark } from "../utils/checkDuplicate.js";
import { sortList } from "../utils/sortList.js";
import { getFolderByName } from "./foldersController.js";

export const getBookmarks = async (req, res) => {
  const sort = sortList(req, "bookmark");
  const bookmarks = await Bookmark.find({ user: req.user.id })
    .populate("folder")
    .sort(sort);
  res.status(200).json(bookmarks);
};

export const newBookmark = async (req, res) => {
  const { title, url, description, tags } = req.body;
  console.log(req.user._id);
  await checkDuplicateBookmark(url, req.user._id);
  const folderId = await getFolderByName(req);
  const newBookmark = new Bookmark({
    title,
    url,
    description,
    folder: folderId,
    tags,
    user: req.user.id,
  });
  await newBookmark.save();
  res.status(201).json(newBookmark);
};

export const getBookmarkById = async (req, res) => {
  const bookmark = await Bookmark.findOne({
    _id: req.params.id,
    user: req.user.id,
  }).populate("folder");

  if (!bookmark) throw new Error("InvalidID");
  res.status(200).json(bookmark);
};

export const updateBookmark = async (req, res) => {
  const { title, url, description, tags } = req.body;
  await checkDuplicateBookmark(url, req.user._id);
  const folderId = await getFolderByName(req);

  const updatedBookmark = await Bookmark.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { title, url, description, folder: folderId, tags },
    { returnDocument: "after" },
  ).populate("folder");

  if (!updatedBookmark) throw new Error("InvalidID");
  res.status(201).json(updatedBookmark);
};

export const deleteBookmark = async (req, res) => {
  const deletedBookmark = await Bookmark.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!deletedBookmark) throw new Error("InvalidID");
  res.status(201).json({ message: "Bookmark deleted" });
};

export const BookmarkWithTag = async (req, res) => {
  const tag_name = req.params.tag;
  const bookmarks = await Bookmark.find({
    "tags.name": tag_name,
    user: req.user.id,
  });
  res.status(200).json(bookmarks);
};
