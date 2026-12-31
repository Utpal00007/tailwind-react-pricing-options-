const Link = ({ route }) => {
  return (
    <div className="p-1 w-full hover:bg-amber-600 rounded-md hover:text-white">
      <li key={route.id} className="mr-10 ">
        <a href={route.path}>{route.name}</a>
      </li>
    </div>
  );
};

export default Link;
