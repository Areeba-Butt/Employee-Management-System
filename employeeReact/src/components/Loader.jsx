import {Spinner} from "react-bootstrap";
const Loader=()=>{
<div>
     <Spinner animation="border" varient="primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
</div>
}
export default Loader;