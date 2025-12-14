import useCustomHook1 from "./custom-hook1";

export default function ItemList() {
    const [items, setItem ] = useCustomHook1("items", ['item1', 'item2']);

    return (
        <div>
            <ul>
                {
                    items.map((item) => {
                       return <li key={item}>{item}</li>
                    })
                }
            </ul>
        </div>
    )
}