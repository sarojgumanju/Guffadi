import useAuthStore from "../stores/useAuthStore";

function ChatPage() {
  const {logout} = useAuthStore();
  return <div className="text-white">ChatPage
  <button onClick={logout}  className="btn btn-primary">Logout</button>
  </div>;
}

export default ChatPage;
