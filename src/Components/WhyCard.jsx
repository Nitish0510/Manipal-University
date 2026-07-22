const WhyCard = ({ icon: Icon, title, description }) => {
  return (
    <div
      className="
      group
      bg-white
      rounded-3xl
      p-8
      border
      border-gray-200
      shadow-sm
      hover:shadow-2xl
      transition-all
      duration-500
      hover:-translate-y-2
      "
    >
      <div
        className="
        w-20
        h-20
        rounded-2xl
        bg-green-50
        flex
        items-center
        justify-center
        group-hover:bg-[#0B6A42]
        transition
        duration-500
        "
      >
        <Icon className="text-4xl text-[#0B6A42] group-hover:text-white transition" />
      </div>

      <h3 className="text-3xl font-bold mt-8">
        {title}
      </h3>

      <p className="text-gray-500 mt-4 leading-8 text-lg">
        {description}
      </p>
    </div>
  );
};

export default WhyCard;