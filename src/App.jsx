import { useState } from 'react'
import Input from './Input'
import Button from './Button'
import Text from './Text'
import { Skeleton } from './Skeleton'
import { Dropdown } from './Dropdown'
import { Select } from './Select'
import { MultiSelect } from './MultiSelect'
import { RadioGroup } from './RadioGroup'
import { Checkbox } from './Checkbox'
import { Modal } from './Modal'
import { Label } from './Label'
import { Textarea } from './Textarea'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [sort, setSort] = useState('new')
  const [tags, setTags] = useState([])
  const [plan, setPlan] = useState('free')
  const [agree, setAgree] = useState(false);
  const [newsletter, setNewsletter] = useState(true)
  const [open, setOpen] = useState(false)
  const [comment, setComment] = useState('')

  const options = [
    { value: 'new', label: 'Сначала новые' },
    { value: 'old', label: 'Сначала старые' },
    { value: 'price', label: 'По цене' },
    { value: 'name', label: 'По названию' },
  ]

  const options2 = [
    { value: 'biba', label: 'Биба' },
    { value: 'boba', label: 'Боба' },
    { value: 'aboba', label: 'Aboba' },
    { value: 'abiba', label: 'Абиба' },
  ]

  const options3 = [
    { value: 'free', label: 'Бесплатный' },
    { value: 'pro', label: 'Pro — 500 ₽/мес' },
    { value: 'Ultra-prime pro', label: 'Ultra-prime pro — 1500 ₽/мес' },
  ]

  return ( <>
  <div className='container'>
    <Text>Кнопки</Text>
    <Button option='primary' size='large'>Отправить</Button>
    <Button option='primary' size='large' disabled>Отправить</Button>
    <Button option='primary' size='medium'>Отправить</Button>
    <Button option='primary' size='medium' disabled>Отправить</Button>
    <Button option='primary' size='small'>Отправить</Button>
    <Button option='primary' size='small' disabled>Отправить</Button>

    <Button option='secondary' size='small'>Отмена</Button>
    </div>
    <div className='container-text'>
      <Text size = 'xl' weight='bold'>Гостиная Анны Павловны начала понемногу наполняться. 
      Приехала высшая знать Петербурга, люди самые разнородные по возрастам и характерам, но одинаковые по обществу, в каком все жили; 
      приехала дочь князя Василия, красавица Элен, заехавшая за отцом, чтобы с ним вместе ехать на праздник посланника.</Text>
      <br/>
      <Text size="md" style="highlight">Гостиная Анны Павловны начала понемногу наполняться. 
      Приехала высшая знать Петербурга, люди самые разнородные по возрастам и характерам, но одинаковые по обществу, в каком все жили; 
      приехала дочь князя Василия, красавица Элен, заехавшая за отцом, чтобы с ним вместе ехать на праздник посланника.</Text>
      <br/>
      <Text size="xs" style="muted">Гостиная Анны Павловны начала понемногу наполняться.
      Приехала высшая знать Петербурга, люди самые разнородные по возрастам и характерам, но одинаковые по обществу, в каком все жили; 
      приехала дочь князя Василия, красавица Элен, заехавшая за отцом, чтобы с ним вместе ехать на праздник посланника.</Text>
    </div>
    <div className='container-ellipsis'>
    <Text size="sm" ellipsizeMode="tail">Гостиная Анны Павловны начала понемногу наполняться.
      Приехала высшая знать Петербурга, люди самые разнородные по возрастам и характерам, но одинаковые по обществу, в каком все жили; 
      приехала дочь князя Василия, красавица Элен, заехавшая за отцом, чтобы с ним вместе ехать на праздник посланника.</Text>
    <Text size="sm" style="highlight" ellipsizeMode="tail">Гостиная Анны Павловны начала понемногу наполняться.
      Приехала высшая знать Петербурга, люди самые разнородные по возрастам и характерам, но одинаковые по обществу, в каком все жили; 
      приехала дочь князя Василия, красавица Элен, заехавшая за отцом, чтобы с ним вместе ехать на праздник посланника.</Text>
    </div>
    <br/>
    <div>
    <Text size="sm">Имя пользователя</Text>
    <br/>
    <Input 
          size="medium"
          placeholder="Введите ваше имя..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
    </div>
    <br/>
     <div>
        <Text size="sm">Имя пользователя</Text>
        <br/>
        <Input 
          size="small"
          disabled 
          value="Anna" 
        />
      </div>
      <Skeleton />
      <Skeleton width="60%" />
      <Skeleton width={120} height={120} radius="50%" />

      <Dropdown trigger="Действия">
      <button className="dropdown__item">Редактировать</button>
      <button className="dropdown__item">Копировать</button>
      <button className="dropdown__item">Удалить</button>
      </Dropdown>

      <Dropdown trigger="Профиль" align="right">
      <button className="dropdown__item">Настройки</button>
      <button className="dropdown__item">Выйти</button>
      </Dropdown>

      <Select
      options={options}
      value={sort}
      onChange={setSort}
      placeholder="Сортировка"
      />

      <MultiSelect
      options={options2}
      value={tags}
      onChange={setTags}
      placeholder="Выберите"
    />

    <RadioGroup
      name="plan"
      options={options}
      value={plan}
      onChange={setPlan}
    />

    <RadioGroup
      name="sort"
      options={options3}
      value={sort}
      onChange={setSort}
    />

    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Checkbox
        label="Согласен с условиями"
        checked={agree}
        onChange={setAgree}
      />
      <Checkbox
        label="Получать рассылку"
        checked={newsletter}
        onChange={setNewsletter}
      />
      <Checkbox label="Несогласен с условиями" disabled />
    </div>

    <div>
      <Button onClick={() => setOpen(true)}>Сохранить</Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Подтверждение"
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Отмена
            </Button>
            <Button onClick={() => setOpen(false)}>
              Сохранить
            </Button>
          </>
        }
      >
        <p>Вы уверены, что хотите сохранить изменения?</p>
      </Modal>
    </div>
    
    <Label htmlFor="email">Email</Label>
    <Label htmlFor="name" required>Имя</Label>
    <Label htmlFor="phone" hint="(необязательно)">Телефон</Label>

    <Textarea
      label="Комментарий"
      placeholder="Введите текст..."
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      maxLength={200}
      showCount
      rows={4}
      error={comment.length < 10 && comment.length > 0 ? 'Слишком коротко' : ''}
    />
    </>
  )
 
}

export default App