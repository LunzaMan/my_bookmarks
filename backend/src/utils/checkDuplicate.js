import Folder from "../models/Folder.js";
import Bookmark from "../models/Bookmark.js";
import User from "../models/User.js";

export const checkDuplicateFolder = async (name, _id) => {
  const isDuplicate = await Folder.findOne({ name, user: _id });
  if (isDuplicate) throw new Error("DuplicateFolderEntry");
  return;
};

export const checkDuplicateBookmark = async (url, _id) => {
  const isDuplicate = await Bookmark.findOne({ url, user: _id });
  console.log(isDuplicate);
  if (isDuplicate) throw new Error("DuplicateURL");
  return;
};

export const checkDuplicateUser = async (email) => {
  const isDuplicate = await User.findOne({ email });
  if (isDuplicate) throw new Error("DuplicateUser");
  return;
};

export const checkIfUserExists = async (email) => {
  const doesExist = await User.findOne({ email });
  if (!doesExist) throw new Error("UserNotFound");
  return;
};
