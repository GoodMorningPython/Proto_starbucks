import Butt from "./Day1/Butt";

const TotalButt = () => {
  const divStyle = {
    width: "600px",
    height: "50px",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
  };
  <div style={divStyle}>
    <Butt bg="primary" br="0px"></Butt>
    <Butt bg="primary" br="5px"></Butt>
    <Butt bg="primary" br="10px"></Butt>
    <Butt bg="secondary" br="0px"></Butt>
    <Butt bg="secondary" br="5px"></Butt>
    <Butt bg="secondary" br="10px"></Butt>
  </div>;
};
export default TotalButt;
