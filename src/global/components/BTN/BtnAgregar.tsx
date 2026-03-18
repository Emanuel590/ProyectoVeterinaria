const BtnAgregar = ({
  title,
  icon,
  color,
  modalName,
}: {
  title: string;
  icon: any;
  color?: string;
  modalName: string;
}) => {
  return (
    <div>
      <label
        htmlFor={modalName}
        className="btn cursor-pointer text-white"
        style={{ backgroundColor: color }}
      >
        {icon} {title}
      </label>
    </div>
  );
};

export default BtnAgregar;
