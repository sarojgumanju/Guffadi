import User from "../models/User.js";
import Message from "../models/Message.js";
import cloudinary from "../lib/cloudinary.js";

const getAllContacts = async (loggedInUserId) => {
  const filteredUsers = await User.find({
    _id: { $ne: loggedInUserId },
  }).select("-password");

  return filteredUsers;
};

const getChatPartners = async (loggedInUserId) => {
  const messages = await Message.find({
    $or: [{ senderId: loggedInUserId }, { receiverId: loggedInUserId }],
  });

  const chatPartnerIds = [
    ...new Set(
      messages.map((msg) =>
        msg.senderId.toString() === loggedInUserId.toString()
          ? msg.receiverId.toString()
          : msg.senderId.toString(),
      ),
    ),
  ];

  const chatPartners = await User.find({ _id: { $in: chatPartnerIds } }).select(
    "-password",
  );

  return chatPartners;
};

const getMessagesByUserId = async (myId, userToChatId) => {
  const messages = await Message.find({
    $or: [
      { senderId: myId, receiverId: userToChatId },
      { senderId: userToChatId, receiverId: myId },
    ],
  });

  return messages;
};

const sendMessage = async (receiverId, senderId, text, image) => {
  // Validate message
  if (!text?.trim() && !image) {
    throw new Error("Message cannot be empty!");
  }

  if (senderId.toString() === receiverId.toString()) {
    throw new Error("Cannot send messages to yourself.");
  }

  const receiverExists = await User.exists({ _id: receiverId });
  if (!receiverExists) {
    throw new Error("Receiver not found!");
  }

  let imageUrl = "";
  if (image) {
    const uploadResponse = await cloudinary.uploader.upload(image, {
      resource_type: "image",
    });
    imageUrl = uploadResponse.secure_url;
  }
  const newMessage = await Message.create({
    receiverId,
    senderId,
    text: text?.trim() || "",
    image: imageUrl,
  });

  return newMessage;
};

export default {
  getAllContacts,
  getChatPartners,
  getMessagesByUserId,
  sendMessage,
  getChatPartners,
};
