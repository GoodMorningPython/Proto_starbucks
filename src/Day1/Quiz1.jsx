import Butt from "./Butt";
const Quiz1 = () => {
  return (
    <div>
      {/*       <Circle width="100px" height="100px" bg="red"></Circle>
      <Circle width="150px" height="50px" bg="orange"></Circle>
      <Circle width="200px" height="100px" bg="yellow"></Circle>
      <Circle width="50px" height="400px" bg="green"></Circle>
      <Circle width="350px" height="80px" bg="blue"></Circle> */}
      {/* <Butt bg="pink" color="black"></Butt>
      <Butt bg="blue" color="red"></Butt>
      <Butt bg="green" color="yellow"></Butt> */}
      <div
        style={{
          width: "600px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
        }}
      >
        <Butt bg="primary" br="0px"></Butt>
        <Butt bg="primary" br="5px"></Butt>
        <Butt bg="primary" br="10px"></Butt>
        <Butt bg="secondary" br="0px"></Butt>
        <Butt bg="secondary" br="5px"></Butt>
        <Butt bg="secondary" br="10px"></Butt>
      </div>
    </div>
  );
};
export default Quiz1;
