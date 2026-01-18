import Item from './Item';

function Items({items, Delete}) {
    if(items.length !== 0) {
        return (
            <div className="rounded-3 p-3 shadow-sm">
                {items.map((item) => (
                    <Item key={item.id} Name={item.name} Amount={item.amount} Id={item.id} Delete={Delete} />
                ))}
            </div>
        )
    }
    else {
        return(<h3>Nothing yet. Add an expense please.</h3>)
    }
}

export default Items;