import {
  APP_PRIVATE_ROUTERS,
  APP_ROUTERS_NOT_ACCESSIBLE_AFTER_AUTH,
} from '@/constants';

export class RouterUtil {
  static isPrivatePath(pathname: string) {
    return APP_PRIVATE_ROUTERS.some((item) => {
      if (item instanceof RegExp) {
        return item.test(pathname);
      }

      return item === pathname;
    });
  }

  static checkAccessibleAfterAuth(pathname: string) {
    return APP_ROUTERS_NOT_ACCESSIBLE_AFTER_AUTH.every(
      item => item !== pathname,
    );
  }
}

/**
 * Generates a URL search string from the given parameters.
 *
 * This function takes an object where keys are parameter names and values are
 * eieans. It converts the values to ther strings, numbers, or boolstrings and
 * appends them to a `URLSearchParams` instance, which is then serialized into
 * a URL-encoded query string.
 *
 * @param params - An object where the keys are the parameter names, and the values
 * can be strings, numbers, or booleans.
 *
 * @returns A URL-encoded query string that can be appended to a URL.
 *
 * @example
 * ```ts
 * const params = {
 *   search: 'apple',
 *   page: 1,
 *   available: true,
 * };
 * const queryString = generateSearchParams(params);
 * console.log(queryString); // "search=apple&page=1&available=true"
 * ```
 */
export function generateSearchParams(
  params: Record<string, string | number | boolean>,
) {
  const urlSearchParams = new URLSearchParams();

  // Add the params you want to include
  Object.keys(params).forEach((key) => {
    urlSearchParams.append(key, params[key]?.toString());
  });

  return urlSearchParams.toString();
}
