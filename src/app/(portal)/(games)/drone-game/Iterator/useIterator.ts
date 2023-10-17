import { useState } from "react"
import useStateRef from 'react-usestateref'

type useIteratorData = {
    elementArray: React.ReactNode[],
    currentElementIndex: number,
    currentElement: React.ReactNode,
    setElements: any,
    pushElement: any,
    popElement: any,
    setElementIndex: any,
    decrementElement: any,
    incrementElement: any,
}

const useIterator = (): useIteratorData => {
    const [currentElementIndex, setCurrentElementIndex] = useState(0)
    const [currentElement, setCurrentElement] = useState<React.ReactNode>()
    const [elementArray, setElementArray] = useState<React.ReactNode[]>([])
    const [elementArrayLength, setElementArrayLength, elementArrayLengthRef] = useStateRef(0)

    const setElementIndex = (index: number) => {
        if (index < 0 || index >= elementArrayLengthRef.current) return
        setCurrentElementIndex(index)
    }

    const decrementElement = () => {
        if (currentElementIndex <= 0) return
        let currIndex = currentElementIndex
        setCurrentElementIndex(current => {
            currIndex = current
            return current - 1
        })  
        setCurrentElement(elementArray[currIndex - 1])
    }

    const incrementElement = () => {
        if (currentElementIndex >= elementArrayLengthRef.current - 1) return 
        let currIndex = currentElementIndex
        setCurrentElementIndex(current => {
            currIndex = current 
            return current + 1
        })
        setCurrentElement(elementArray[currIndex + 1])
    }

    const pushElement = () => {
        //TODO: finish
    }

    const popElement = () => {
        //TODO: finish
    }

    const setElements = (elements: any[]) => {
        setElementArray(elements)
        setElementArrayLength(elements.length)
        setCurrentElement(elements[0])
    }

    return {
        elementArray,
        currentElementIndex,
        currentElement,
        setElements,
        pushElement,
        popElement,
        setElementIndex,
        decrementElement,
        incrementElement,
    }
} 

export default useIterator