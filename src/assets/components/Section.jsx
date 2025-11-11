const Section = (props) => {
  const imgs = [1, 2, 3];

  return (
    <div className="section">
      <h2>{props.cat}</h2>
      <div className="image-container">
        {props.imgs.map((img) => (
          <img key={img} src={img} />
        ))}
      </div>
    </div>
  );
};

export default Section;
