const BENEFITS = [
  {
    title: <>Detailed Link<br />Analytics</>,
    text: <>Stay on top of your links&apos;<br /> performance and get<br /> insights into the clicks you<br /> earn and people you reach.</>,
    image: "/image1.png",
  },
  {
    title: <>Fully Branded<br />Domains</>,
    text: <>Customize every part of<br /> your links with branded<br /> domains — say goodbye to<br /> default link shortening!</>,
    image: "/image2.png",
  },
  {
    title: <>Bulk Short URLs</>,
    text: <>Scale your communications<br /> with our API, and create<br /> thousands of unique short<br /> links in the blink of an eye.</>,
    image: "/image3.png",
  },
  {
    title: <>Link Management</>,
    text: <>Take full control of your<br /> links: search, edit, and<br /> manage thousands at a<br /> time from a convenient<br /> dashboard.</>,
    image: "/image4.png",
  },
];

export default function Benefits() {
  return (
    <div className="second">
      <div className="main-topic">
        <h1 className="plans-benefit">TinyURL Plans Include:</h1>
      </div>
      <div className="explain-benefit">
        {BENEFITS.map((benefit, index) => (
          <div key={index} className={`benefit${index + 1}`}>
            <h3>{benefit.title}</h3>
            <p>{benefit.text}</p>
            <img src={benefit.image} className="image" alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}
