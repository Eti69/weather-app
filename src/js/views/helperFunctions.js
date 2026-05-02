export function DOM_creator(element, appendTo, className, source, alt, textCont){
    const DOM_element = document.createElement(element);
    if(className != null) DOM_element.classList.add(className);
    if(source !== null) DOM_element.src = source;
    if(alt!== null) DOM_element.alt = alt;
    if(textCont !== null) DOM_element.textContent = textCont;
    appendTo.append(DOM_element);

    return DOM_element;
}


