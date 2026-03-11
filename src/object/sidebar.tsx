import "./sidebar.css"

interface Category{
    categoryDescript: string
    path?: string    
}
interface SortCheckBox{
    categoryTitle: string
    typeCheck?: string;
    value: Category[]
}
interface AppProps{
    category: Category[];
    minPrice: number;
    maxPrice: number;
    checkBox?: SortCheckBox[];
    
}

function Title(title : string){
    return (
        <div className="title">
            <div>{title}</div> 
            <div>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 13H5V11H19V13Z" fill="#FFF200"></path>
                </svg>
            </div>
        </div>
    )
}

function Sidebar({category, minPrice, maxPrice, checkBox} : AppProps){
    return(
        <>
            <div className="sidebar">
                <div className="conteiner">
                    <div>
                        {Title("Категорія")}
                        <ul>
                            {category.map(item => (<li><a href={item.path}>{item.categoryDescript}</a></li>))}
                        </ul>
                    </div>
                    <hr />
                    <div>
                        {Title("Ціна")}
                        <div className="valuePriceAndSlider">
                            <div className="valuePrice">
                                <p>{minPrice} ₴</p>
                                <p>{maxPrice} ₴</p>
                            </div>                 
                            <div className="sliderPiceValue">
                                <div className="circle"></div>
                                <div className="line"></div>
                                <div className="circle"></div>
                            </div>   
                        </div>                    
                    </div>
                    <hr />
                    {checkBox?.map(item =>(
                        <>
                            {Title(item.categoryTitle)}
                            <ul>
                                {item.value.map(itemInItem => (
                                    <li>
                                        <label>
                                            {item.typeCheck != "color" ?(
                                                <>
                                                    <input type="checkbox" className="castomChek"></input>
                                                </>
                                            ): (
                                                <>
                                                    <input type="checkbox" className="collor" style={{backgroundColor: itemInItem.path}}></input>
                                                </>
                                            )}
                                            <span>{itemInItem.categoryDescript}</span>
                                        </label>
                                    </li>
                                ))}
                            </ul>
                            <hr />
                        </>
                    ))}
                </div>
            </div>
        </>
    )
}
export default Sidebar;