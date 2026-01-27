import img from "../../assets/new-year.png";

function ImageComponent() {
  return (
    <div>
      <h2>New Year</h2>
      <img
        src={img}
        alt="Image"
        style={{ width: "320px", borderRadius: "12px" }}
      />
    </div>
  );
}

export default ImageComponent;
