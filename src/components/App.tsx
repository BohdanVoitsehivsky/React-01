
import Accordion from "./Accordion/Accordion";
import { useState } from "react";

import { TagManager } from "./TagManager/TagManager";


const data = [
  {
  label: "Accordion1",
  description: "Some description for Accordion1"

},

{
  label: "Accordion2",
  description: "Some description for Accordion2"

},

{
  label: "Accordion3",
  description: "Some description for Accordion3"

}
]

const tags = [
"First tag",
"Second tag",
"Third tag",
"fourth tag",
"film tag",
"Movie tag"
]


const App = () => {
  const [activeAccordion, setActiveAccordion] = useState(0)
  const handleChangeAccodion = (index: number) => {
    setActiveAccordion(index)
  }
  
  return <div>
    {data.map((el, index) => <Accordion
    key={el.label}
    label={el.label}
     description={el.description}
     onAccordionClick={() => handleChangeAccodion(index)}
     isOpen={activeAccordion===index} />)}
    <hr />
    <hr />
    <br />
    
      <TagManager tags={tags}/>
    
  </div>
}
export default App;