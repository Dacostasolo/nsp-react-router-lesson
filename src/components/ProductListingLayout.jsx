import { Outlet } from "react-router";

export function ProductListingLayout() {
  return (
    <div className="bg-amber-200"> 
      <Outlet />
    </div>
  );
}
