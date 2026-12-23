import { createFileRoute, Link } from '@tanstack/react-router'
import { MealSearchForm } from '@/components/MealSearchForm'
import { Route as MealRoute } from './route'

export const Route = createFileRoute('/meals/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { meals } = MealRoute.useLoaderData()
  const { s } = MealRoute.useSearch()
  return (
    <section>
      <h1>Meals</h1>
      <MealSearchForm searchTerm={s ?? ''} />
      {meals ? (
        <ul>
          {meals.map((meal) => {
            const { strMeal, idMeal } = meal
            return (
              <li key={idMeal}>
                <Link to='/meals/$mealId' params={{ mealId: idMeal }}>
                  {strMeal}
                </Link>
              </li>
            )
          })}
        </ul>
      ) : (
        <p>{s ? `No meals found for “${s}”.` : 'No meals found.'}</p>
      )}
    </section>
  )
}
