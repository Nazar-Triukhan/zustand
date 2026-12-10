import useTaskStore from "../store/taskStore"

function Filter () {

    const setFilter = useTaskStore(state => state.setFilter)
    const text = useTaskStore(state => state.filter)

    return (
        <div className="filter">
            <button onClick={() => setFilter('All')} className={text === 'All'? "filter-btn active": 'filter-btn'} type="button">All</button>
            <button onClick={() => setFilter('Active')} className={text === 'Active'? "filter-btn active": 'filter-btn'} type="button">Active</button>
            <button onClick={() => setFilter('Completed')} className={text === 'Completed'? "filter-btn active": 'filter-btn'} type="button">Completed</button>
        </div>
    )
}

export default Filter