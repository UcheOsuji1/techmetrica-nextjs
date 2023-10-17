import { FC, useEffect, useState, cloneElement } from "react"

interface Iterator {
    elementArray: React.ReactNode[],
    currentElement?: number
}

const Iterator: FC<Iterator> = ({elementArray, currentElement=0}) => {

    // give each prop an onFinish function that returns the data
    // give each element an onfinish function
    // if the component has set an onFinish function, put it in the iterrator function and pass the new wrapped function to the component

    /*
        <OrangeButton onFinish={customFinish}></OrangeButton>

        iteratorFinish() {
            ...
            customFinish()
        }

        pass this itertorFinish to the components onFinish when cloning it
    */

    const [modifiedElementArray, setModifiedElementArray] = useState<any>([])
    const [iteratorData, setIteratorData] = useState<any>([])

    const updateOnFinish = (component: any) => {
        if (component.props.onFinish && typeof component.props.onFinish === 'function') {
            const onFinishFunc = component.props.onFinish
        
            const updatedOnFinishFunc = (data: any) => {
                let newData = updateData(data)
                newData = onFinishFunc(newData)
                setIteratorData((prev: any[]) => [...prev, newData])
            }
        
            return cloneElement(component, { ...component.props, onFinish: updatedOnFinishFunc})
        }

        return cloneElement(component, { ...component.props, onFinish: defaultOnFinish })
    }

    const updateData = (data: any) => { 
        return data
    }

    const defaultOnFinish = (data: any) => {
        setIteratorData((prev: any[]) => [...prev, data])
        return data
    }

    useEffect(() => {
        const newElementArray = elementArray.map((element) => updateOnFinish(element));
        setModifiedElementArray(newElementArray)
    }, [elementArray]) 

    return ( 
        <div className="Iterator">
            {modifiedElementArray[currentElement]}
        </div>
    )
}

export default Iterator