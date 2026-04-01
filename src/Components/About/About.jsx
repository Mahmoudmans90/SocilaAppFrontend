import image from "../../assets/reddit.webp";
export default function About() {
  return (
    <>
      <div className="hidden md:block mx-3 w-[70%]  text-slate-100 p-7 mt-5 mb-20 rounded-3xl border  border-slate-700 relative ">
        <h1 className="text-6xl mb-5 font-bold ">Blog App </h1>
        <p className="my-5 text-slate-300">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas,
          quae et quasi temporibus culpa officia eaque nobis earum, aliquid
          iusto, dolorum placeat quos amet quaerat modi saepe itaque a facilis
          atque in at enim tenetur hic. Odio quo magnam laudantium quaerat
          commodi, hic nisi facilis eum asperiores ut, perspiciatis fuga
          suscipit cum vel eius est earum velit consectetur culpa eveniet?
          Dolorum expedita, mollitia cum esse quis ipsa nisi tempora tempore
          delectus qui temporibus? Aut officia, sint culpa expedita, qui magni
          rem odit sapiente maxime, tempore odio itaque unde eveniet maiores
          quasi consequatur pariatur corrupti necessitatibus dolor quam
          cupiditate nobis quas..
        </p>
        <div className="bg-slate-500 relative h-100 w-full z-10">
          <div className="bg-slate-500 relative h-100 w-full z-10 opacity-50"></div>
          <img
            src={image}
            className="h-100 w-full absolute top-0 left-0 z-0"
            alt=""
          />
        </div>
      </div>
    </>
  );
}
