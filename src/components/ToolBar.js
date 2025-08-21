import { useId } from 'react';

const ToolBar = () => {
  return (
    <>
      <input type="text" placeholder="Search" id={useId() + '-searchText'} />
      <p>Toggle Button</p>
    </>
  );
};
export default ToolBar;
