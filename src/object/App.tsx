import './App.css'

interface Card{
  src: string[];
  name: string;
  price: number;
  discount?: number;
  isStoke: boolean;
  reviewsCount?: number;
  star?: number; //1-5 int not float
}
interface AppProps {
  cards: Card[];
}
function formatNumber(num: number) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
function App({cards}: AppProps) {

  return (
    <>
    <div className='mainCards'>
      {cards.map((item) => (
          <div className='cardConteiner'>
            <a href="#">
              <div>
                <div className='nextOrPay'>
                  <div className='sliderButton'>{item.src.length > 1 && (
                      <>
                        <button className='slider beak'>Previous</button>
                        <button className='slider next'>Next</button>
                      </>
                    )
                  }</div>
                  <div className='payButton'><a href="#">{item.isStoke ? "Купити" : "Передзамовлення"}</a></div>
                </div>
                <div className='foto'>
                  {(item.reviewsCount == null && item.star == null) ?
                    (<img src={item.src[0]}/>) :
                    (<img src={item.src[0]} className='smolMainImg'/>)
                  }
                </div>
              </div>
              <div className='infoConteiner'>
                <div>
                  <div className='name'>{item.name}</div>
                  {(item.reviewsCount != null && item.star != null) && (
                  <div className='star'>
                    <div className='starConteiner'>
                      <svg width="50" height="20" viewBox="0 0 50 20" xmlns="http://www.w3.org/2000/svg">
                        <g transform="translate(0,4)">
                          {Array.from({ length: 5 }).map((_, i) => ( //как зделать такой щётчиик у гпт спросил
                              <polygon
                                  key={i}
                                  points="2,0 2.6,1.5 4.5,1.5 3,2.5 3.3,4.3 2,3 0.7,4.3 1,2.5 -0.5,1.5 1.4,1.5"
                                  fill={item.star != null && i < item.star ? "yellow" : "#ccc"} 
                                  transform={`translate(${i * 9},0) scale(2)`} //i*9 ето типа отступ для того что-би они не в 1 месте били
                                />
                              )
                            )
                          }  
                        </g>
                      </svg>
                    </div>
                    <div>відгуків: {item.reviewsCount} </div>
                  </div>
                )}
                </div>
                <div className='payInfo'>  
                  <div className='priceInfo'>            
                    <div className='nowPrice'>{item.discount == null ? formatNumber(item.price) : formatNumber(item.discount)} ₴</div>
                    <div className='originalPrice'>{item.discount && formatNumber(item.price) + " ₴"}</div>
                  </div>
                  <div className='credit'>
                    <div>
                      <img className="dark-sticker " src="https://yabloki.ua/media/image/54/f5/46358e3afc2efbc852e620e81e95.svg" width="28px" height="28px" alt="Sticker Top"/>
                    </div>
                    <div>
                      <img className="dark-sticker " src="https://yabloki.ua/media/image/65/44/d9d8e03506cf0616d5c983ea91ac.svg" width="28px" height="28px" alt="Sticker Top"/>
                    </div>
                    <div>
                      <img className="dark-sticker " src="https://yabloki.ua/media/image/e2/6f/d557b35e5288f4c001404d927c47.svg" width="28px" height="28px" alt="Sticker Top"/>
                    </div>
                    <div>
                      <img className="dark-sticker " src="https://yabloki.ua/media/image/e7/c0/79d57f9d8670669e4d5bda31acae.svg" width="28px" height="28px" alt="Sticker Top"/>
                    </div>
                  </div>
                </div>
              </div>  
            </a>
          </div>    
          )
        )
      }
    </div>
    </>
  )
}

export default App
