import {
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import GroceryListPage from '../pages/GroceryListPages';
import AddGrocery from '../pages/AddGrocery';
import EditGrocery from '../pages/EditGrocery';
import Layout from '../components/Layout';

const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  path: '/',
  getParentRoute: () => rootRoute,
  component: GroceryListPage,
});

const addRoute = createRoute({
  path: '/add',
  getParentRoute: () => rootRoute,
  component: AddGrocery,
});

const editRoute = createRoute({
  path: '/edit/$id',
  getParentRoute: () => rootRoute,
  component: EditGrocery,
});

const routeTree = rootRoute.addChildren([indexRoute, addRoute, editRoute]);

export const router = createRouter({ routeTree });

export { indexRoute };
