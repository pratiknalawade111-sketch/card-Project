function Item() {
    const item=[{ id: 1, name: 'apple' }, { id: 2, name: 'banana' }, { id: 3, name: 'orange' }];
    return (
        <div>
            <h1>Item List</h1>
            <ol>
                {item.map((items)=>(
                    <li key={items.id}>
                        {items.name}</li>
                ))}
            </ol>
        </div>
    );
}
export default Item;