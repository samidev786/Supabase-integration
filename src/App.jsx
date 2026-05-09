import { supabase } from "../supabase/supabase";
const App = () => {

const Login = async () => {
 const response = await supabase.auth.signInWithPassword({
    email: "samishaikh12313@gmail.com",
    password: "123343"
  });

  console.log("DATA:", response.data);
  console.log("ERROR:", response.error);

}
return <button onClick={Login}>Login</button>
}
export default App;