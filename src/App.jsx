import './App.css'
import { Card } from './components/Card.jsx'
import { CardContent } from './components/CardContent.jsx'
import emptyImg from './img/empty_card.png'

function App() {

  return (
    <div className="container">

      <Card img={emptyImg}>
        <CardContent
          title={'Заголовок карточки'}
          text={'Небольшой пример текста, который будет основываться на названии карточки и составлять основную часть её содержимого.'}
        />
      </Card>

      <Card>
        <CardContent
          title={'Заголовок в другом режиме'}
          text={'С вспомогательным текстом ниже для естественного перехода к дополнительному контенту.'}
        />
      </Card>

      <Card img={'https://cdn.sanity.io/images/0vv8moc6/dvm360/298f16b4936a090ee4094cf005f76ff7678452ad-5338x3559.jpg?fit=crop&auto=format'}>
        <CardContent
          title={'А это дополнительный тест'}
          text={'Чтобы проверить работоспособность внешней ссылки.'}
        />
      </Card>
    </div>
  )
}

export default App