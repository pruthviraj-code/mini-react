import React from "./react";

import { render } from "./react-dom";

function createElement(type, props, ...children) {
  const reactElement = {
    type,
    props: {
      ...props,
    },
  };

  if (children.length) reactElement.props.children = children;
  return reactElement;
}

let states = [];
let stateIndex = 0;

export const useState = (initialState) => {
  const currentIndex = stateIndex;
  states[currentIndex] = states[currentIndex] ?? initialState;

  const setState = (newState) => {
    states[currentIndex] = newState;
    stateIndex = 0; // reset for next render
    render(<App />, document.getElementById("root"));
  };

  stateIndex++;
  return [states[currentIndex], setState];
};

export default {
  createElement,
}
