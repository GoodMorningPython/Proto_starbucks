import SocialLogin from "./Day1/SocialLogin";

const App = () => {
  const sns = [
    { name: "Facebook" },
    { name: "Twitch" },
    { name: "Dribble" },
    { name: "Apple" },
  ];
  return (
    <>
      {sns.map((v) => (
        <SocialLogin {...v} />
      ))}
    </>
  );
};

export default App;
