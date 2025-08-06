const Butt = (props) => {
  const bgobj = {
    primary: "#205BF3",
    secondary: "#478DF5",
  };
  const buttonStyle = {
    backgroundColor: bgobj[props.bg],
    color: "white",
    borderRadius: props.br,
    padding: "10px 45px",
    // boxshadow: "red 60px -16px", // 이거 쉬는 시간에 물어봐야 겠다.
    border: "0px solid black",
    textAlign: "center",
    margin: "20px",
  };
  return <button style={buttonStyle}>button</button>;
};
export default Butt;
