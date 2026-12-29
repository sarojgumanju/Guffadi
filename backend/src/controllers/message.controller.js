import User from "../models/User.js";
import messageService from "../services/message.service.js";

const getAllContacts = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const contacts = await messageService.getAllContacts(loggedInUserId);
    return res.status(200).json({
      success: true,
      message: "All contacts retrieved successfully!",
      data: contacts,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getChatPartners = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const chatPartners = await messageService.getChatPartners(loggedInUserId);

    return res.status(200).json({
      success: true,
      messsage: "All Chat partners retrieved successfully!",
      data: chatPartners,
    });
  } catch (error) {
    console.log("Error in message controller", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getMessagesByUserId = async (req, res) => {
  try {
    const myId = req.user._id;
    const { id: userToChatId } = req.params;
    const messages = await messageService.getMessagesByUserId(
      myId,
      userToChatId,
    );

    return res.status(200).json({
      success: true,
      message: "Messages retrieved successfully!",
      data: messages,
    });
  } catch (error) {
    console.log("Error in message controller: ", error.message);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error!" });
  }
};

const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    const newMessage = await messageService.sendMessage(
      receiverId,
      senderId,
      text,
      image,
    );

    return res.status(201).json({
      success: true,
      message: "Message sent successfully!",
      data: newMessage,
    });
  } catch (error) {
    console.error("Send message error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export default {
  getAllContacts,
  getChatPartners,
  getMessagesByUserId,
  sendMessage,
};
