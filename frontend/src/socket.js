import { io } from "socket.io-client";
import { API_URL } from "./config";

const socket = io(API_URL, {
  withCredentials: true,
  autoConnect: false,
  auth: (callback) => {
    callback({
      token: localStorage.getItem("adminToken"),
    });
  },
});

export default socket;