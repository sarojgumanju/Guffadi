import useAuthStore from "../stores/useAuthStore"

function ChatPage() {
  const {authUser, isLoggedIn, login} = useAuthStore();
  console.log("Auth User", authUser);
  console.log("isLoggedIn ", isLoggedIn);

  return (
    <div className="text-white">
      ChatPage
      <button className="btn btn-primary" onClick={login}>Login</button>
      
    </div>
  )
}

export default ChatPage
