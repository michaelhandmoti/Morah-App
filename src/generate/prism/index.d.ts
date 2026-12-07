
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Vendor
 * 
 */
export type Vendor = $Result.DefaultSelection<Prisma.$VendorPayload>
/**
 * Model Listing
 * 
 */
export type Listing = $Result.DefaultSelection<Prisma.$ListingPayload>
/**
 * Model Order
 * 
 */
export type Order = $Result.DefaultSelection<Prisma.$OrderPayload>
/**
 * Model SubOrder
 * 
 */
export type SubOrder = $Result.DefaultSelection<Prisma.$SubOrderPayload>
/**
 * Model OrderItem
 * 
 */
export type OrderItem = $Result.DefaultSelection<Prisma.$OrderItemPayload>
/**
 * Model WalletLedger
 * 
 */
export type WalletLedger = $Result.DefaultSelection<Prisma.$WalletLedgerPayload>
/**
 * Model Dispute
 * 
 */
export type Dispute = $Result.DefaultSelection<Prisma.$DisputePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  BUYER: 'BUYER',
  VENDOR: 'VENDOR',
  ADMIN: 'ADMIN'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const ListingType: {
  PRODUCT: 'PRODUCT',
  SERVICE: 'SERVICE'
};

export type ListingType = (typeof ListingType)[keyof typeof ListingType]


export const FulfillmentType: {
  DELIVERY: 'DELIVERY',
  PICKUP: 'PICKUP',
  SERVICE_BOOKING: 'SERVICE_BOOKING'
};

export type FulfillmentType = (typeof FulfillmentType)[keyof typeof FulfillmentType]


export const OrderStatus: {
  PENDING_PAYMENT: 'PENDING_PAYMENT',
  PAID: 'PAID',
  PROCESSING: 'PROCESSING',
  SHIPPED_OR_IN_PROGRESS: 'SHIPPED_OR_IN_PROGRESS',
  DELIVERED: 'DELIVERED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  DISPUTED: 'DISPUTED'
};

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus]


export const EscrowStatus: {
  HELD: 'HELD',
  RELEASED: 'RELEASED',
  REFUNDED: 'REFUNDED',
  DISPUTED: 'DISPUTED'
};

export type EscrowStatus = (typeof EscrowStatus)[keyof typeof EscrowStatus]


export const LedgerEntryType: {
  ESCROW_CREDIT: 'ESCROW_CREDIT',
  ESCROW_RELEASE: 'ESCROW_RELEASE',
  PAYOUT_WITHDRAWAL: 'PAYOUT_WITHDRAWAL',
  PLATFORM_FEE: 'PLATFORM_FEE',
  REFUND_DEBIT: 'REFUND_DEBIT'
};

export type LedgerEntryType = (typeof LedgerEntryType)[keyof typeof LedgerEntryType]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type ListingType = $Enums.ListingType

export const ListingType: typeof $Enums.ListingType

export type FulfillmentType = $Enums.FulfillmentType

export const FulfillmentType: typeof $Enums.FulfillmentType

export type OrderStatus = $Enums.OrderStatus

export const OrderStatus: typeof $Enums.OrderStatus

export type EscrowStatus = $Enums.EscrowStatus

export const EscrowStatus: typeof $Enums.EscrowStatus

export type LedgerEntryType = $Enums.LedgerEntryType

export const LedgerEntryType: typeof $Enums.LedgerEntryType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vendor`: Exposes CRUD operations for the **Vendor** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Vendors
    * const vendors = await prisma.vendor.findMany()
    * ```
    */
  get vendor(): Prisma.VendorDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.listing`: Exposes CRUD operations for the **Listing** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Listings
    * const listings = await prisma.listing.findMany()
    * ```
    */
  get listing(): Prisma.ListingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.order`: Exposes CRUD operations for the **Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.order.findMany()
    * ```
    */
  get order(): Prisma.OrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.subOrder`: Exposes CRUD operations for the **SubOrder** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SubOrders
    * const subOrders = await prisma.subOrder.findMany()
    * ```
    */
  get subOrder(): Prisma.SubOrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.orderItem`: Exposes CRUD operations for the **OrderItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OrderItems
    * const orderItems = await prisma.orderItem.findMany()
    * ```
    */
  get orderItem(): Prisma.OrderItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.walletLedger`: Exposes CRUD operations for the **WalletLedger** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WalletLedgers
    * const walletLedgers = await prisma.walletLedger.findMany()
    * ```
    */
  get walletLedger(): Prisma.WalletLedgerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.dispute`: Exposes CRUD operations for the **Dispute** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Disputes
    * const disputes = await prisma.dispute.findMany()
    * ```
    */
  get dispute(): Prisma.DisputeDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Vendor: 'Vendor',
    Listing: 'Listing',
    Order: 'Order',
    SubOrder: 'SubOrder',
    OrderItem: 'OrderItem',
    WalletLedger: 'WalletLedger',
    Dispute: 'Dispute'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "vendor" | "listing" | "order" | "subOrder" | "orderItem" | "walletLedger" | "dispute"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Vendor: {
        payload: Prisma.$VendorPayload<ExtArgs>
        fields: Prisma.VendorFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VendorFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VendorFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          findFirst: {
            args: Prisma.VendorFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VendorFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          findMany: {
            args: Prisma.VendorFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>[]
          }
          create: {
            args: Prisma.VendorCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          createMany: {
            args: Prisma.VendorCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VendorCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>[]
          }
          delete: {
            args: Prisma.VendorDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          update: {
            args: Prisma.VendorUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          deleteMany: {
            args: Prisma.VendorDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VendorUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VendorUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>[]
          }
          upsert: {
            args: Prisma.VendorUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          aggregate: {
            args: Prisma.VendorAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVendor>
          }
          groupBy: {
            args: Prisma.VendorGroupByArgs<ExtArgs>
            result: $Utils.Optional<VendorGroupByOutputType>[]
          }
          count: {
            args: Prisma.VendorCountArgs<ExtArgs>
            result: $Utils.Optional<VendorCountAggregateOutputType> | number
          }
        }
      }
      Listing: {
        payload: Prisma.$ListingPayload<ExtArgs>
        fields: Prisma.ListingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ListingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ListingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>
          }
          findFirst: {
            args: Prisma.ListingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ListingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>
          }
          findMany: {
            args: Prisma.ListingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>[]
          }
          create: {
            args: Prisma.ListingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>
          }
          createMany: {
            args: Prisma.ListingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ListingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>[]
          }
          delete: {
            args: Prisma.ListingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>
          }
          update: {
            args: Prisma.ListingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>
          }
          deleteMany: {
            args: Prisma.ListingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ListingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ListingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>[]
          }
          upsert: {
            args: Prisma.ListingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ListingPayload>
          }
          aggregate: {
            args: Prisma.ListingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateListing>
          }
          groupBy: {
            args: Prisma.ListingGroupByArgs<ExtArgs>
            result: $Utils.Optional<ListingGroupByOutputType>[]
          }
          count: {
            args: Prisma.ListingCountArgs<ExtArgs>
            result: $Utils.Optional<ListingCountAggregateOutputType> | number
          }
        }
      }
      Order: {
        payload: Prisma.$OrderPayload<ExtArgs>
        fields: Prisma.OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findFirst: {
            args: Prisma.OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findMany: {
            args: Prisma.OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          create: {
            args: Prisma.OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          createMany: {
            args: Prisma.OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          delete: {
            args: Prisma.OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          update: {
            args: Prisma.OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          deleteMany: {
            args: Prisma.OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          upsert: {
            args: Prisma.OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          aggregate: {
            args: Prisma.OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder>
          }
          groupBy: {
            args: Prisma.OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderCountArgs<ExtArgs>
            result: $Utils.Optional<OrderCountAggregateOutputType> | number
          }
        }
      }
      SubOrder: {
        payload: Prisma.$SubOrderPayload<ExtArgs>
        fields: Prisma.SubOrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SubOrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SubOrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>
          }
          findFirst: {
            args: Prisma.SubOrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SubOrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>
          }
          findMany: {
            args: Prisma.SubOrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>[]
          }
          create: {
            args: Prisma.SubOrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>
          }
          createMany: {
            args: Prisma.SubOrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SubOrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>[]
          }
          delete: {
            args: Prisma.SubOrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>
          }
          update: {
            args: Prisma.SubOrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>
          }
          deleteMany: {
            args: Prisma.SubOrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SubOrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SubOrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>[]
          }
          upsert: {
            args: Prisma.SubOrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubOrderPayload>
          }
          aggregate: {
            args: Prisma.SubOrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSubOrder>
          }
          groupBy: {
            args: Prisma.SubOrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<SubOrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.SubOrderCountArgs<ExtArgs>
            result: $Utils.Optional<SubOrderCountAggregateOutputType> | number
          }
        }
      }
      OrderItem: {
        payload: Prisma.$OrderItemPayload<ExtArgs>
        fields: Prisma.OrderItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          findFirst: {
            args: Prisma.OrderItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          findMany: {
            args: Prisma.OrderItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          create: {
            args: Prisma.OrderItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          createMany: {
            args: Prisma.OrderItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          delete: {
            args: Prisma.OrderItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          update: {
            args: Prisma.OrderItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          deleteMany: {
            args: Prisma.OrderItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>[]
          }
          upsert: {
            args: Prisma.OrderItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderItemPayload>
          }
          aggregate: {
            args: Prisma.OrderItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrderItem>
          }
          groupBy: {
            args: Prisma.OrderItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderItemCountArgs<ExtArgs>
            result: $Utils.Optional<OrderItemCountAggregateOutputType> | number
          }
        }
      }
      WalletLedger: {
        payload: Prisma.$WalletLedgerPayload<ExtArgs>
        fields: Prisma.WalletLedgerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WalletLedgerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WalletLedgerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>
          }
          findFirst: {
            args: Prisma.WalletLedgerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WalletLedgerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>
          }
          findMany: {
            args: Prisma.WalletLedgerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>[]
          }
          create: {
            args: Prisma.WalletLedgerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>
          }
          createMany: {
            args: Prisma.WalletLedgerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WalletLedgerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>[]
          }
          delete: {
            args: Prisma.WalletLedgerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>
          }
          update: {
            args: Prisma.WalletLedgerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>
          }
          deleteMany: {
            args: Prisma.WalletLedgerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WalletLedgerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WalletLedgerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>[]
          }
          upsert: {
            args: Prisma.WalletLedgerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WalletLedgerPayload>
          }
          aggregate: {
            args: Prisma.WalletLedgerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWalletLedger>
          }
          groupBy: {
            args: Prisma.WalletLedgerGroupByArgs<ExtArgs>
            result: $Utils.Optional<WalletLedgerGroupByOutputType>[]
          }
          count: {
            args: Prisma.WalletLedgerCountArgs<ExtArgs>
            result: $Utils.Optional<WalletLedgerCountAggregateOutputType> | number
          }
        }
      }
      Dispute: {
        payload: Prisma.$DisputePayload<ExtArgs>
        fields: Prisma.DisputeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DisputeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DisputeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>
          }
          findFirst: {
            args: Prisma.DisputeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DisputeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>
          }
          findMany: {
            args: Prisma.DisputeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>[]
          }
          create: {
            args: Prisma.DisputeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>
          }
          createMany: {
            args: Prisma.DisputeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DisputeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>[]
          }
          delete: {
            args: Prisma.DisputeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>
          }
          update: {
            args: Prisma.DisputeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>
          }
          deleteMany: {
            args: Prisma.DisputeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DisputeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DisputeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>[]
          }
          upsert: {
            args: Prisma.DisputeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DisputePayload>
          }
          aggregate: {
            args: Prisma.DisputeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDispute>
          }
          groupBy: {
            args: Prisma.DisputeGroupByArgs<ExtArgs>
            result: $Utils.Optional<DisputeGroupByOutputType>[]
          }
          count: {
            args: Prisma.DisputeCountArgs<ExtArgs>
            result: $Utils.Optional<DisputeCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    vendor?: VendorOmit
    listing?: ListingOmit
    order?: OrderOmit
    subOrder?: SubOrderOmit
    orderItem?: OrderItemOmit
    walletLedger?: WalletLedgerOmit
    dispute?: DisputeOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    orders: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orders?: boolean | UserCountOutputTypeCountOrdersArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
  }


  /**
   * Count Type VendorCountOutputType
   */

  export type VendorCountOutputType = {
    listings: number
    subOrders: number
    ledgerEntries: number
  }

  export type VendorCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    listings?: boolean | VendorCountOutputTypeCountListingsArgs
    subOrders?: boolean | VendorCountOutputTypeCountSubOrdersArgs
    ledgerEntries?: boolean | VendorCountOutputTypeCountLedgerEntriesArgs
  }

  // Custom InputTypes
  /**
   * VendorCountOutputType without action
   */
  export type VendorCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VendorCountOutputType
     */
    select?: VendorCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VendorCountOutputType without action
   */
  export type VendorCountOutputTypeCountListingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingWhereInput
  }

  /**
   * VendorCountOutputType without action
   */
  export type VendorCountOutputTypeCountSubOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubOrderWhereInput
  }

  /**
   * VendorCountOutputType without action
   */
  export type VendorCountOutputTypeCountLedgerEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WalletLedgerWhereInput
  }


  /**
   * Count Type ListingCountOutputType
   */

  export type ListingCountOutputType = {
    orderItems: number
  }

  export type ListingCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    orderItems?: boolean | ListingCountOutputTypeCountOrderItemsArgs
  }

  // Custom InputTypes
  /**
   * ListingCountOutputType without action
   */
  export type ListingCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ListingCountOutputType
     */
    select?: ListingCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ListingCountOutputType without action
   */
  export type ListingCountOutputTypeCountOrderItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
  }


  /**
   * Count Type OrderCountOutputType
   */

  export type OrderCountOutputType = {
    subOrders: number
  }

  export type OrderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subOrders?: boolean | OrderCountOutputTypeCountSubOrdersArgs
  }

  // Custom InputTypes
  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderCountOutputType
     */
    select?: OrderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OrderCountOutputType without action
   */
  export type OrderCountOutputTypeCountSubOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubOrderWhereInput
  }


  /**
   * Count Type SubOrderCountOutputType
   */

  export type SubOrderCountOutputType = {
    items: number
    disputes: number
    ledgerEntries: number
  }

  export type SubOrderCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    items?: boolean | SubOrderCountOutputTypeCountItemsArgs
    disputes?: boolean | SubOrderCountOutputTypeCountDisputesArgs
    ledgerEntries?: boolean | SubOrderCountOutputTypeCountLedgerEntriesArgs
  }

  // Custom InputTypes
  /**
   * SubOrderCountOutputType without action
   */
  export type SubOrderCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrderCountOutputType
     */
    select?: SubOrderCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SubOrderCountOutputType without action
   */
  export type SubOrderCountOutputTypeCountItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
  }

  /**
   * SubOrderCountOutputType without action
   */
  export type SubOrderCountOutputTypeCountDisputesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DisputeWhereInput
  }

  /**
   * SubOrderCountOutputType without action
   */
  export type SubOrderCountOutputTypeCountLedgerEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WalletLedgerWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    fullName: string | null
    phone: string | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    fullName: string | null
    phone: string | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    fullName: number
    phone: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    phone?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    phone?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    phone?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    fullName: string
    phone: string | null
    role: $Enums.UserRole
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vendorProfile?: boolean | User$vendorProfileArgs<ExtArgs>
    orders?: boolean | User$ordersArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "fullName" | "phone" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vendorProfile?: boolean | User$vendorProfileArgs<ExtArgs>
    orders?: boolean | User$ordersArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      vendorProfile: Prisma.$VendorPayload<ExtArgs> | null
      orders: Prisma.$OrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      fullName: string
      phone: string | null
      role: $Enums.UserRole
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vendorProfile<T extends User$vendorProfileArgs<ExtArgs> = {}>(args?: Subset<T, User$vendorProfileArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    orders<T extends User$ordersArgs<ExtArgs> = {}>(args?: Subset<T, User$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly fullName: FieldRef<"User", 'String'>
    readonly phone: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.vendorProfile
   */
  export type User$vendorProfileArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    where?: VendorWhereInput
  }

  /**
   * User.orders
   */
  export type User$ordersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    cursor?: OrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Vendor
   */

  export type AggregateVendor = {
    _count: VendorCountAggregateOutputType | null
    _avg: VendorAvgAggregateOutputType | null
    _sum: VendorSumAggregateOutputType | null
    _min: VendorMinAggregateOutputType | null
    _max: VendorMaxAggregateOutputType | null
  }

  export type VendorAvgAggregateOutputType = {
    commissionRateBps: number | null
    availableBalanceKobo: number | null
    pendingEscrowKobo: number | null
  }

  export type VendorSumAggregateOutputType = {
    commissionRateBps: number | null
    availableBalanceKobo: bigint | null
    pendingEscrowKobo: bigint | null
  }

  export type VendorMinAggregateOutputType = {
    id: string | null
    userId: string | null
    storeName: string | null
    slug: string | null
    tagline: string | null
    bio: string | null
    city: string | null
    state: string | null
    logoUrl: string | null
    isVerified: boolean | null
    commissionRateBps: number | null
    bankName: string | null
    bankCode: string | null
    accountNumber: string | null
    accountName: string | null
    paystackRecipient: string | null
    availableBalanceKobo: bigint | null
    pendingEscrowKobo: bigint | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VendorMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    storeName: string | null
    slug: string | null
    tagline: string | null
    bio: string | null
    city: string | null
    state: string | null
    logoUrl: string | null
    isVerified: boolean | null
    commissionRateBps: number | null
    bankName: string | null
    bankCode: string | null
    accountNumber: string | null
    accountName: string | null
    paystackRecipient: string | null
    availableBalanceKobo: bigint | null
    pendingEscrowKobo: bigint | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VendorCountAggregateOutputType = {
    id: number
    userId: number
    storeName: number
    slug: number
    tagline: number
    bio: number
    city: number
    state: number
    logoUrl: number
    isVerified: number
    commissionRateBps: number
    bankName: number
    bankCode: number
    accountNumber: number
    accountName: number
    paystackRecipient: number
    availableBalanceKobo: number
    pendingEscrowKobo: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type VendorAvgAggregateInputType = {
    commissionRateBps?: true
    availableBalanceKobo?: true
    pendingEscrowKobo?: true
  }

  export type VendorSumAggregateInputType = {
    commissionRateBps?: true
    availableBalanceKobo?: true
    pendingEscrowKobo?: true
  }

  export type VendorMinAggregateInputType = {
    id?: true
    userId?: true
    storeName?: true
    slug?: true
    tagline?: true
    bio?: true
    city?: true
    state?: true
    logoUrl?: true
    isVerified?: true
    commissionRateBps?: true
    bankName?: true
    bankCode?: true
    accountNumber?: true
    accountName?: true
    paystackRecipient?: true
    availableBalanceKobo?: true
    pendingEscrowKobo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VendorMaxAggregateInputType = {
    id?: true
    userId?: true
    storeName?: true
    slug?: true
    tagline?: true
    bio?: true
    city?: true
    state?: true
    logoUrl?: true
    isVerified?: true
    commissionRateBps?: true
    bankName?: true
    bankCode?: true
    accountNumber?: true
    accountName?: true
    paystackRecipient?: true
    availableBalanceKobo?: true
    pendingEscrowKobo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VendorCountAggregateInputType = {
    id?: true
    userId?: true
    storeName?: true
    slug?: true
    tagline?: true
    bio?: true
    city?: true
    state?: true
    logoUrl?: true
    isVerified?: true
    commissionRateBps?: true
    bankName?: true
    bankCode?: true
    accountNumber?: true
    accountName?: true
    paystackRecipient?: true
    availableBalanceKobo?: true
    pendingEscrowKobo?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type VendorAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vendor to aggregate.
     */
    where?: VendorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vendors to fetch.
     */
    orderBy?: VendorOrderByWithRelationInput | VendorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VendorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vendors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Vendors
    **/
    _count?: true | VendorCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VendorAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VendorSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VendorMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VendorMaxAggregateInputType
  }

  export type GetVendorAggregateType<T extends VendorAggregateArgs> = {
        [P in keyof T & keyof AggregateVendor]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVendor[P]>
      : GetScalarType<T[P], AggregateVendor[P]>
  }




  export type VendorGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VendorWhereInput
    orderBy?: VendorOrderByWithAggregationInput | VendorOrderByWithAggregationInput[]
    by: VendorScalarFieldEnum[] | VendorScalarFieldEnum
    having?: VendorScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VendorCountAggregateInputType | true
    _avg?: VendorAvgAggregateInputType
    _sum?: VendorSumAggregateInputType
    _min?: VendorMinAggregateInputType
    _max?: VendorMaxAggregateInputType
  }

  export type VendorGroupByOutputType = {
    id: string
    userId: string
    storeName: string
    slug: string
    tagline: string | null
    bio: string | null
    city: string | null
    state: string | null
    logoUrl: string | null
    isVerified: boolean
    commissionRateBps: number
    bankName: string | null
    bankCode: string | null
    accountNumber: string | null
    accountName: string | null
    paystackRecipient: string | null
    availableBalanceKobo: bigint
    pendingEscrowKobo: bigint
    createdAt: Date
    updatedAt: Date
    _count: VendorCountAggregateOutputType | null
    _avg: VendorAvgAggregateOutputType | null
    _sum: VendorSumAggregateOutputType | null
    _min: VendorMinAggregateOutputType | null
    _max: VendorMaxAggregateOutputType | null
  }

  type GetVendorGroupByPayload<T extends VendorGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VendorGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VendorGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VendorGroupByOutputType[P]>
            : GetScalarType<T[P], VendorGroupByOutputType[P]>
        }
      >
    >


  export type VendorSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    storeName?: boolean
    slug?: boolean
    tagline?: boolean
    bio?: boolean
    city?: boolean
    state?: boolean
    logoUrl?: boolean
    isVerified?: boolean
    commissionRateBps?: boolean
    bankName?: boolean
    bankCode?: boolean
    accountNumber?: boolean
    accountName?: boolean
    paystackRecipient?: boolean
    availableBalanceKobo?: boolean
    pendingEscrowKobo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    listings?: boolean | Vendor$listingsArgs<ExtArgs>
    subOrders?: boolean | Vendor$subOrdersArgs<ExtArgs>
    ledgerEntries?: boolean | Vendor$ledgerEntriesArgs<ExtArgs>
    _count?: boolean | VendorCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vendor"]>

  export type VendorSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    storeName?: boolean
    slug?: boolean
    tagline?: boolean
    bio?: boolean
    city?: boolean
    state?: boolean
    logoUrl?: boolean
    isVerified?: boolean
    commissionRateBps?: boolean
    bankName?: boolean
    bankCode?: boolean
    accountNumber?: boolean
    accountName?: boolean
    paystackRecipient?: boolean
    availableBalanceKobo?: boolean
    pendingEscrowKobo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vendor"]>

  export type VendorSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    storeName?: boolean
    slug?: boolean
    tagline?: boolean
    bio?: boolean
    city?: boolean
    state?: boolean
    logoUrl?: boolean
    isVerified?: boolean
    commissionRateBps?: boolean
    bankName?: boolean
    bankCode?: boolean
    accountNumber?: boolean
    accountName?: boolean
    paystackRecipient?: boolean
    availableBalanceKobo?: boolean
    pendingEscrowKobo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vendor"]>

  export type VendorSelectScalar = {
    id?: boolean
    userId?: boolean
    storeName?: boolean
    slug?: boolean
    tagline?: boolean
    bio?: boolean
    city?: boolean
    state?: boolean
    logoUrl?: boolean
    isVerified?: boolean
    commissionRateBps?: boolean
    bankName?: boolean
    bankCode?: boolean
    accountNumber?: boolean
    accountName?: boolean
    paystackRecipient?: boolean
    availableBalanceKobo?: boolean
    pendingEscrowKobo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type VendorOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "storeName" | "slug" | "tagline" | "bio" | "city" | "state" | "logoUrl" | "isVerified" | "commissionRateBps" | "bankName" | "bankCode" | "accountNumber" | "accountName" | "paystackRecipient" | "availableBalanceKobo" | "pendingEscrowKobo" | "createdAt" | "updatedAt", ExtArgs["result"]["vendor"]>
  export type VendorInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    listings?: boolean | Vendor$listingsArgs<ExtArgs>
    subOrders?: boolean | Vendor$subOrdersArgs<ExtArgs>
    ledgerEntries?: boolean | Vendor$ledgerEntriesArgs<ExtArgs>
    _count?: boolean | VendorCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VendorIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type VendorIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $VendorPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Vendor"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      listings: Prisma.$ListingPayload<ExtArgs>[]
      subOrders: Prisma.$SubOrderPayload<ExtArgs>[]
      ledgerEntries: Prisma.$WalletLedgerPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      storeName: string
      slug: string
      tagline: string | null
      bio: string | null
      city: string | null
      state: string | null
      logoUrl: string | null
      isVerified: boolean
      commissionRateBps: number
      bankName: string | null
      bankCode: string | null
      accountNumber: string | null
      accountName: string | null
      paystackRecipient: string | null
      availableBalanceKobo: bigint
      pendingEscrowKobo: bigint
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["vendor"]>
    composites: {}
  }

  type VendorGetPayload<S extends boolean | null | undefined | VendorDefaultArgs> = $Result.GetResult<Prisma.$VendorPayload, S>

  type VendorCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VendorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VendorCountAggregateInputType | true
    }

  export interface VendorDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Vendor'], meta: { name: 'Vendor' } }
    /**
     * Find zero or one Vendor that matches the filter.
     * @param {VendorFindUniqueArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VendorFindUniqueArgs>(args: SelectSubset<T, VendorFindUniqueArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Vendor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VendorFindUniqueOrThrowArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VendorFindUniqueOrThrowArgs>(args: SelectSubset<T, VendorFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vendor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindFirstArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VendorFindFirstArgs>(args?: SelectSubset<T, VendorFindFirstArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vendor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindFirstOrThrowArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VendorFindFirstOrThrowArgs>(args?: SelectSubset<T, VendorFindFirstOrThrowArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Vendors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Vendors
     * const vendors = await prisma.vendor.findMany()
     * 
     * // Get first 10 Vendors
     * const vendors = await prisma.vendor.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vendorWithIdOnly = await prisma.vendor.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VendorFindManyArgs>(args?: SelectSubset<T, VendorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Vendor.
     * @param {VendorCreateArgs} args - Arguments to create a Vendor.
     * @example
     * // Create one Vendor
     * const Vendor = await prisma.vendor.create({
     *   data: {
     *     // ... data to create a Vendor
     *   }
     * })
     * 
     */
    create<T extends VendorCreateArgs>(args: SelectSubset<T, VendorCreateArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Vendors.
     * @param {VendorCreateManyArgs} args - Arguments to create many Vendors.
     * @example
     * // Create many Vendors
     * const vendor = await prisma.vendor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VendorCreateManyArgs>(args?: SelectSubset<T, VendorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Vendors and returns the data saved in the database.
     * @param {VendorCreateManyAndReturnArgs} args - Arguments to create many Vendors.
     * @example
     * // Create many Vendors
     * const vendor = await prisma.vendor.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Vendors and only return the `id`
     * const vendorWithIdOnly = await prisma.vendor.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VendorCreateManyAndReturnArgs>(args?: SelectSubset<T, VendorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Vendor.
     * @param {VendorDeleteArgs} args - Arguments to delete one Vendor.
     * @example
     * // Delete one Vendor
     * const Vendor = await prisma.vendor.delete({
     *   where: {
     *     // ... filter to delete one Vendor
     *   }
     * })
     * 
     */
    delete<T extends VendorDeleteArgs>(args: SelectSubset<T, VendorDeleteArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Vendor.
     * @param {VendorUpdateArgs} args - Arguments to update one Vendor.
     * @example
     * // Update one Vendor
     * const vendor = await prisma.vendor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VendorUpdateArgs>(args: SelectSubset<T, VendorUpdateArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Vendors.
     * @param {VendorDeleteManyArgs} args - Arguments to filter Vendors to delete.
     * @example
     * // Delete a few Vendors
     * const { count } = await prisma.vendor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VendorDeleteManyArgs>(args?: SelectSubset<T, VendorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vendors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Vendors
     * const vendor = await prisma.vendor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VendorUpdateManyArgs>(args: SelectSubset<T, VendorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vendors and returns the data updated in the database.
     * @param {VendorUpdateManyAndReturnArgs} args - Arguments to update many Vendors.
     * @example
     * // Update many Vendors
     * const vendor = await prisma.vendor.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Vendors and only return the `id`
     * const vendorWithIdOnly = await prisma.vendor.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VendorUpdateManyAndReturnArgs>(args: SelectSubset<T, VendorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Vendor.
     * @param {VendorUpsertArgs} args - Arguments to update or create a Vendor.
     * @example
     * // Update or create a Vendor
     * const vendor = await prisma.vendor.upsert({
     *   create: {
     *     // ... data to create a Vendor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Vendor we want to update
     *   }
     * })
     */
    upsert<T extends VendorUpsertArgs>(args: SelectSubset<T, VendorUpsertArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Vendors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorCountArgs} args - Arguments to filter Vendors to count.
     * @example
     * // Count the number of Vendors
     * const count = await prisma.vendor.count({
     *   where: {
     *     // ... the filter for the Vendors we want to count
     *   }
     * })
    **/
    count<T extends VendorCountArgs>(
      args?: Subset<T, VendorCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VendorCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Vendor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VendorAggregateArgs>(args: Subset<T, VendorAggregateArgs>): Prisma.PrismaPromise<GetVendorAggregateType<T>>

    /**
     * Group by Vendor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VendorGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VendorGroupByArgs['orderBy'] }
        : { orderBy?: VendorGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VendorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVendorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Vendor model
   */
  readonly fields: VendorFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Vendor.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VendorClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    listings<T extends Vendor$listingsArgs<ExtArgs> = {}>(args?: Subset<T, Vendor$listingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    subOrders<T extends Vendor$subOrdersArgs<ExtArgs> = {}>(args?: Subset<T, Vendor$subOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ledgerEntries<T extends Vendor$ledgerEntriesArgs<ExtArgs> = {}>(args?: Subset<T, Vendor$ledgerEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Vendor model
   */
  interface VendorFieldRefs {
    readonly id: FieldRef<"Vendor", 'String'>
    readonly userId: FieldRef<"Vendor", 'String'>
    readonly storeName: FieldRef<"Vendor", 'String'>
    readonly slug: FieldRef<"Vendor", 'String'>
    readonly tagline: FieldRef<"Vendor", 'String'>
    readonly bio: FieldRef<"Vendor", 'String'>
    readonly city: FieldRef<"Vendor", 'String'>
    readonly state: FieldRef<"Vendor", 'String'>
    readonly logoUrl: FieldRef<"Vendor", 'String'>
    readonly isVerified: FieldRef<"Vendor", 'Boolean'>
    readonly commissionRateBps: FieldRef<"Vendor", 'Int'>
    readonly bankName: FieldRef<"Vendor", 'String'>
    readonly bankCode: FieldRef<"Vendor", 'String'>
    readonly accountNumber: FieldRef<"Vendor", 'String'>
    readonly accountName: FieldRef<"Vendor", 'String'>
    readonly paystackRecipient: FieldRef<"Vendor", 'String'>
    readonly availableBalanceKobo: FieldRef<"Vendor", 'BigInt'>
    readonly pendingEscrowKobo: FieldRef<"Vendor", 'BigInt'>
    readonly createdAt: FieldRef<"Vendor", 'DateTime'>
    readonly updatedAt: FieldRef<"Vendor", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Vendor findUnique
   */
  export type VendorFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * Filter, which Vendor to fetch.
     */
    where: VendorWhereUniqueInput
  }

  /**
   * Vendor findUniqueOrThrow
   */
  export type VendorFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * Filter, which Vendor to fetch.
     */
    where: VendorWhereUniqueInput
  }

  /**
   * Vendor findFirst
   */
  export type VendorFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * Filter, which Vendor to fetch.
     */
    where?: VendorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vendors to fetch.
     */
    orderBy?: VendorOrderByWithRelationInput | VendorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vendors.
     */
    cursor?: VendorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vendors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vendors.
     */
    distinct?: VendorScalarFieldEnum | VendorScalarFieldEnum[]
  }

  /**
   * Vendor findFirstOrThrow
   */
  export type VendorFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * Filter, which Vendor to fetch.
     */
    where?: VendorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vendors to fetch.
     */
    orderBy?: VendorOrderByWithRelationInput | VendorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vendors.
     */
    cursor?: VendorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vendors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vendors.
     */
    distinct?: VendorScalarFieldEnum | VendorScalarFieldEnum[]
  }

  /**
   * Vendor findMany
   */
  export type VendorFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * Filter, which Vendors to fetch.
     */
    where?: VendorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vendors to fetch.
     */
    orderBy?: VendorOrderByWithRelationInput | VendorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Vendors.
     */
    cursor?: VendorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vendors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vendors.
     */
    distinct?: VendorScalarFieldEnum | VendorScalarFieldEnum[]
  }

  /**
   * Vendor create
   */
  export type VendorCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * The data needed to create a Vendor.
     */
    data: XOR<VendorCreateInput, VendorUncheckedCreateInput>
  }

  /**
   * Vendor createMany
   */
  export type VendorCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Vendors.
     */
    data: VendorCreateManyInput | VendorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Vendor createManyAndReturn
   */
  export type VendorCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * The data used to create many Vendors.
     */
    data: VendorCreateManyInput | VendorCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Vendor update
   */
  export type VendorUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * The data needed to update a Vendor.
     */
    data: XOR<VendorUpdateInput, VendorUncheckedUpdateInput>
    /**
     * Choose, which Vendor to update.
     */
    where: VendorWhereUniqueInput
  }

  /**
   * Vendor updateMany
   */
  export type VendorUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Vendors.
     */
    data: XOR<VendorUpdateManyMutationInput, VendorUncheckedUpdateManyInput>
    /**
     * Filter which Vendors to update
     */
    where?: VendorWhereInput
    /**
     * Limit how many Vendors to update.
     */
    limit?: number
  }

  /**
   * Vendor updateManyAndReturn
   */
  export type VendorUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * The data used to update Vendors.
     */
    data: XOR<VendorUpdateManyMutationInput, VendorUncheckedUpdateManyInput>
    /**
     * Filter which Vendors to update
     */
    where?: VendorWhereInput
    /**
     * Limit how many Vendors to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Vendor upsert
   */
  export type VendorUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * The filter to search for the Vendor to update in case it exists.
     */
    where: VendorWhereUniqueInput
    /**
     * In case the Vendor found by the `where` argument doesn't exist, create a new Vendor with this data.
     */
    create: XOR<VendorCreateInput, VendorUncheckedCreateInput>
    /**
     * In case the Vendor was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VendorUpdateInput, VendorUncheckedUpdateInput>
  }

  /**
   * Vendor delete
   */
  export type VendorDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
    /**
     * Filter which Vendor to delete.
     */
    where: VendorWhereUniqueInput
  }

  /**
   * Vendor deleteMany
   */
  export type VendorDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vendors to delete
     */
    where?: VendorWhereInput
    /**
     * Limit how many Vendors to delete.
     */
    limit?: number
  }

  /**
   * Vendor.listings
   */
  export type Vendor$listingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    where?: ListingWhereInput
    orderBy?: ListingOrderByWithRelationInput | ListingOrderByWithRelationInput[]
    cursor?: ListingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ListingScalarFieldEnum | ListingScalarFieldEnum[]
  }

  /**
   * Vendor.subOrders
   */
  export type Vendor$subOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    where?: SubOrderWhereInput
    orderBy?: SubOrderOrderByWithRelationInput | SubOrderOrderByWithRelationInput[]
    cursor?: SubOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SubOrderScalarFieldEnum | SubOrderScalarFieldEnum[]
  }

  /**
   * Vendor.ledgerEntries
   */
  export type Vendor$ledgerEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    where?: WalletLedgerWhereInput
    orderBy?: WalletLedgerOrderByWithRelationInput | WalletLedgerOrderByWithRelationInput[]
    cursor?: WalletLedgerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WalletLedgerScalarFieldEnum | WalletLedgerScalarFieldEnum[]
  }

  /**
   * Vendor without action
   */
  export type VendorDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VendorInclude<ExtArgs> | null
  }


  /**
   * Model Listing
   */

  export type AggregateListing = {
    _count: ListingCountAggregateOutputType | null
    _avg: ListingAvgAggregateOutputType | null
    _sum: ListingSumAggregateOutputType | null
    _min: ListingMinAggregateOutputType | null
    _max: ListingMaxAggregateOutputType | null
  }

  export type ListingAvgAggregateOutputType = {
    priceKobo: number | null
    stock: number | null
    durationMinutes: number | null
  }

  export type ListingSumAggregateOutputType = {
    priceKobo: bigint | null
    stock: number | null
    durationMinutes: number | null
  }

  export type ListingMinAggregateOutputType = {
    id: string | null
    vendorId: string | null
    type: $Enums.ListingType | null
    title: string | null
    slug: string | null
    description: string | null
    category: string | null
    priceKobo: bigint | null
    currency: string | null
    stock: number | null
    durationMinutes: number | null
    locationLabel: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ListingMaxAggregateOutputType = {
    id: string | null
    vendorId: string | null
    type: $Enums.ListingType | null
    title: string | null
    slug: string | null
    description: string | null
    category: string | null
    priceKobo: bigint | null
    currency: string | null
    stock: number | null
    durationMinutes: number | null
    locationLabel: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ListingCountAggregateOutputType = {
    id: number
    vendorId: number
    type: number
    title: number
    slug: number
    description: number
    category: number
    priceKobo: number
    currency: number
    stock: number
    durationMinutes: number
    locationLabel: number
    images: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ListingAvgAggregateInputType = {
    priceKobo?: true
    stock?: true
    durationMinutes?: true
  }

  export type ListingSumAggregateInputType = {
    priceKobo?: true
    stock?: true
    durationMinutes?: true
  }

  export type ListingMinAggregateInputType = {
    id?: true
    vendorId?: true
    type?: true
    title?: true
    slug?: true
    description?: true
    category?: true
    priceKobo?: true
    currency?: true
    stock?: true
    durationMinutes?: true
    locationLabel?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ListingMaxAggregateInputType = {
    id?: true
    vendorId?: true
    type?: true
    title?: true
    slug?: true
    description?: true
    category?: true
    priceKobo?: true
    currency?: true
    stock?: true
    durationMinutes?: true
    locationLabel?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ListingCountAggregateInputType = {
    id?: true
    vendorId?: true
    type?: true
    title?: true
    slug?: true
    description?: true
    category?: true
    priceKobo?: true
    currency?: true
    stock?: true
    durationMinutes?: true
    locationLabel?: true
    images?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ListingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Listing to aggregate.
     */
    where?: ListingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Listings to fetch.
     */
    orderBy?: ListingOrderByWithRelationInput | ListingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ListingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Listings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Listings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Listings
    **/
    _count?: true | ListingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ListingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ListingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ListingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ListingMaxAggregateInputType
  }

  export type GetListingAggregateType<T extends ListingAggregateArgs> = {
        [P in keyof T & keyof AggregateListing]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateListing[P]>
      : GetScalarType<T[P], AggregateListing[P]>
  }




  export type ListingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ListingWhereInput
    orderBy?: ListingOrderByWithAggregationInput | ListingOrderByWithAggregationInput[]
    by: ListingScalarFieldEnum[] | ListingScalarFieldEnum
    having?: ListingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ListingCountAggregateInputType | true
    _avg?: ListingAvgAggregateInputType
    _sum?: ListingSumAggregateInputType
    _min?: ListingMinAggregateInputType
    _max?: ListingMaxAggregateInputType
  }

  export type ListingGroupByOutputType = {
    id: string
    vendorId: string
    type: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint
    currency: string
    stock: number | null
    durationMinutes: number | null
    locationLabel: string | null
    images: string[]
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: ListingCountAggregateOutputType | null
    _avg: ListingAvgAggregateOutputType | null
    _sum: ListingSumAggregateOutputType | null
    _min: ListingMinAggregateOutputType | null
    _max: ListingMaxAggregateOutputType | null
  }

  type GetListingGroupByPayload<T extends ListingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ListingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ListingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ListingGroupByOutputType[P]>
            : GetScalarType<T[P], ListingGroupByOutputType[P]>
        }
      >
    >


  export type ListingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vendorId?: boolean
    type?: boolean
    title?: boolean
    slug?: boolean
    description?: boolean
    category?: boolean
    priceKobo?: boolean
    currency?: boolean
    stock?: boolean
    durationMinutes?: boolean
    locationLabel?: boolean
    images?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    orderItems?: boolean | Listing$orderItemsArgs<ExtArgs>
    _count?: boolean | ListingCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["listing"]>

  export type ListingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vendorId?: boolean
    type?: boolean
    title?: boolean
    slug?: boolean
    description?: boolean
    category?: boolean
    priceKobo?: boolean
    currency?: boolean
    stock?: boolean
    durationMinutes?: boolean
    locationLabel?: boolean
    images?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["listing"]>

  export type ListingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vendorId?: boolean
    type?: boolean
    title?: boolean
    slug?: boolean
    description?: boolean
    category?: boolean
    priceKobo?: boolean
    currency?: boolean
    stock?: boolean
    durationMinutes?: boolean
    locationLabel?: boolean
    images?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["listing"]>

  export type ListingSelectScalar = {
    id?: boolean
    vendorId?: boolean
    type?: boolean
    title?: boolean
    slug?: boolean
    description?: boolean
    category?: boolean
    priceKobo?: boolean
    currency?: boolean
    stock?: boolean
    durationMinutes?: boolean
    locationLabel?: boolean
    images?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ListingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vendorId" | "type" | "title" | "slug" | "description" | "category" | "priceKobo" | "currency" | "stock" | "durationMinutes" | "locationLabel" | "images" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["listing"]>
  export type ListingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    orderItems?: boolean | Listing$orderItemsArgs<ExtArgs>
    _count?: boolean | ListingCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ListingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
  }
  export type ListingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
  }

  export type $ListingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Listing"
    objects: {
      vendor: Prisma.$VendorPayload<ExtArgs>
      orderItems: Prisma.$OrderItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vendorId: string
      type: $Enums.ListingType
      title: string
      slug: string
      description: string
      category: string
      priceKobo: bigint
      currency: string
      stock: number | null
      durationMinutes: number | null
      locationLabel: string | null
      images: string[]
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["listing"]>
    composites: {}
  }

  type ListingGetPayload<S extends boolean | null | undefined | ListingDefaultArgs> = $Result.GetResult<Prisma.$ListingPayload, S>

  type ListingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ListingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ListingCountAggregateInputType | true
    }

  export interface ListingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Listing'], meta: { name: 'Listing' } }
    /**
     * Find zero or one Listing that matches the filter.
     * @param {ListingFindUniqueArgs} args - Arguments to find a Listing
     * @example
     * // Get one Listing
     * const listing = await prisma.listing.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ListingFindUniqueArgs>(args: SelectSubset<T, ListingFindUniqueArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Listing that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ListingFindUniqueOrThrowArgs} args - Arguments to find a Listing
     * @example
     * // Get one Listing
     * const listing = await prisma.listing.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ListingFindUniqueOrThrowArgs>(args: SelectSubset<T, ListingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Listing that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingFindFirstArgs} args - Arguments to find a Listing
     * @example
     * // Get one Listing
     * const listing = await prisma.listing.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ListingFindFirstArgs>(args?: SelectSubset<T, ListingFindFirstArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Listing that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingFindFirstOrThrowArgs} args - Arguments to find a Listing
     * @example
     * // Get one Listing
     * const listing = await prisma.listing.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ListingFindFirstOrThrowArgs>(args?: SelectSubset<T, ListingFindFirstOrThrowArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Listings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Listings
     * const listings = await prisma.listing.findMany()
     * 
     * // Get first 10 Listings
     * const listings = await prisma.listing.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const listingWithIdOnly = await prisma.listing.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ListingFindManyArgs>(args?: SelectSubset<T, ListingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Listing.
     * @param {ListingCreateArgs} args - Arguments to create a Listing.
     * @example
     * // Create one Listing
     * const Listing = await prisma.listing.create({
     *   data: {
     *     // ... data to create a Listing
     *   }
     * })
     * 
     */
    create<T extends ListingCreateArgs>(args: SelectSubset<T, ListingCreateArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Listings.
     * @param {ListingCreateManyArgs} args - Arguments to create many Listings.
     * @example
     * // Create many Listings
     * const listing = await prisma.listing.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ListingCreateManyArgs>(args?: SelectSubset<T, ListingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Listings and returns the data saved in the database.
     * @param {ListingCreateManyAndReturnArgs} args - Arguments to create many Listings.
     * @example
     * // Create many Listings
     * const listing = await prisma.listing.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Listings and only return the `id`
     * const listingWithIdOnly = await prisma.listing.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ListingCreateManyAndReturnArgs>(args?: SelectSubset<T, ListingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Listing.
     * @param {ListingDeleteArgs} args - Arguments to delete one Listing.
     * @example
     * // Delete one Listing
     * const Listing = await prisma.listing.delete({
     *   where: {
     *     // ... filter to delete one Listing
     *   }
     * })
     * 
     */
    delete<T extends ListingDeleteArgs>(args: SelectSubset<T, ListingDeleteArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Listing.
     * @param {ListingUpdateArgs} args - Arguments to update one Listing.
     * @example
     * // Update one Listing
     * const listing = await prisma.listing.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ListingUpdateArgs>(args: SelectSubset<T, ListingUpdateArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Listings.
     * @param {ListingDeleteManyArgs} args - Arguments to filter Listings to delete.
     * @example
     * // Delete a few Listings
     * const { count } = await prisma.listing.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ListingDeleteManyArgs>(args?: SelectSubset<T, ListingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Listings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Listings
     * const listing = await prisma.listing.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ListingUpdateManyArgs>(args: SelectSubset<T, ListingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Listings and returns the data updated in the database.
     * @param {ListingUpdateManyAndReturnArgs} args - Arguments to update many Listings.
     * @example
     * // Update many Listings
     * const listing = await prisma.listing.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Listings and only return the `id`
     * const listingWithIdOnly = await prisma.listing.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ListingUpdateManyAndReturnArgs>(args: SelectSubset<T, ListingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Listing.
     * @param {ListingUpsertArgs} args - Arguments to update or create a Listing.
     * @example
     * // Update or create a Listing
     * const listing = await prisma.listing.upsert({
     *   create: {
     *     // ... data to create a Listing
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Listing we want to update
     *   }
     * })
     */
    upsert<T extends ListingUpsertArgs>(args: SelectSubset<T, ListingUpsertArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Listings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingCountArgs} args - Arguments to filter Listings to count.
     * @example
     * // Count the number of Listings
     * const count = await prisma.listing.count({
     *   where: {
     *     // ... the filter for the Listings we want to count
     *   }
     * })
    **/
    count<T extends ListingCountArgs>(
      args?: Subset<T, ListingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ListingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Listing.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ListingAggregateArgs>(args: Subset<T, ListingAggregateArgs>): Prisma.PrismaPromise<GetListingAggregateType<T>>

    /**
     * Group by Listing.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ListingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ListingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ListingGroupByArgs['orderBy'] }
        : { orderBy?: ListingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ListingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetListingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Listing model
   */
  readonly fields: ListingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Listing.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ListingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vendor<T extends VendorDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VendorDefaultArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    orderItems<T extends Listing$orderItemsArgs<ExtArgs> = {}>(args?: Subset<T, Listing$orderItemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Listing model
   */
  interface ListingFieldRefs {
    readonly id: FieldRef<"Listing", 'String'>
    readonly vendorId: FieldRef<"Listing", 'String'>
    readonly type: FieldRef<"Listing", 'ListingType'>
    readonly title: FieldRef<"Listing", 'String'>
    readonly slug: FieldRef<"Listing", 'String'>
    readonly description: FieldRef<"Listing", 'String'>
    readonly category: FieldRef<"Listing", 'String'>
    readonly priceKobo: FieldRef<"Listing", 'BigInt'>
    readonly currency: FieldRef<"Listing", 'String'>
    readonly stock: FieldRef<"Listing", 'Int'>
    readonly durationMinutes: FieldRef<"Listing", 'Int'>
    readonly locationLabel: FieldRef<"Listing", 'String'>
    readonly images: FieldRef<"Listing", 'String[]'>
    readonly isActive: FieldRef<"Listing", 'Boolean'>
    readonly createdAt: FieldRef<"Listing", 'DateTime'>
    readonly updatedAt: FieldRef<"Listing", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Listing findUnique
   */
  export type ListingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * Filter, which Listing to fetch.
     */
    where: ListingWhereUniqueInput
  }

  /**
   * Listing findUniqueOrThrow
   */
  export type ListingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * Filter, which Listing to fetch.
     */
    where: ListingWhereUniqueInput
  }

  /**
   * Listing findFirst
   */
  export type ListingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * Filter, which Listing to fetch.
     */
    where?: ListingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Listings to fetch.
     */
    orderBy?: ListingOrderByWithRelationInput | ListingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Listings.
     */
    cursor?: ListingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Listings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Listings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Listings.
     */
    distinct?: ListingScalarFieldEnum | ListingScalarFieldEnum[]
  }

  /**
   * Listing findFirstOrThrow
   */
  export type ListingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * Filter, which Listing to fetch.
     */
    where?: ListingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Listings to fetch.
     */
    orderBy?: ListingOrderByWithRelationInput | ListingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Listings.
     */
    cursor?: ListingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Listings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Listings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Listings.
     */
    distinct?: ListingScalarFieldEnum | ListingScalarFieldEnum[]
  }

  /**
   * Listing findMany
   */
  export type ListingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * Filter, which Listings to fetch.
     */
    where?: ListingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Listings to fetch.
     */
    orderBy?: ListingOrderByWithRelationInput | ListingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Listings.
     */
    cursor?: ListingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Listings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Listings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Listings.
     */
    distinct?: ListingScalarFieldEnum | ListingScalarFieldEnum[]
  }

  /**
   * Listing create
   */
  export type ListingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * The data needed to create a Listing.
     */
    data: XOR<ListingCreateInput, ListingUncheckedCreateInput>
  }

  /**
   * Listing createMany
   */
  export type ListingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Listings.
     */
    data: ListingCreateManyInput | ListingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Listing createManyAndReturn
   */
  export type ListingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * The data used to create many Listings.
     */
    data: ListingCreateManyInput | ListingCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Listing update
   */
  export type ListingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * The data needed to update a Listing.
     */
    data: XOR<ListingUpdateInput, ListingUncheckedUpdateInput>
    /**
     * Choose, which Listing to update.
     */
    where: ListingWhereUniqueInput
  }

  /**
   * Listing updateMany
   */
  export type ListingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Listings.
     */
    data: XOR<ListingUpdateManyMutationInput, ListingUncheckedUpdateManyInput>
    /**
     * Filter which Listings to update
     */
    where?: ListingWhereInput
    /**
     * Limit how many Listings to update.
     */
    limit?: number
  }

  /**
   * Listing updateManyAndReturn
   */
  export type ListingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * The data used to update Listings.
     */
    data: XOR<ListingUpdateManyMutationInput, ListingUncheckedUpdateManyInput>
    /**
     * Filter which Listings to update
     */
    where?: ListingWhereInput
    /**
     * Limit how many Listings to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Listing upsert
   */
  export type ListingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * The filter to search for the Listing to update in case it exists.
     */
    where: ListingWhereUniqueInput
    /**
     * In case the Listing found by the `where` argument doesn't exist, create a new Listing with this data.
     */
    create: XOR<ListingCreateInput, ListingUncheckedCreateInput>
    /**
     * In case the Listing was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ListingUpdateInput, ListingUncheckedUpdateInput>
  }

  /**
   * Listing delete
   */
  export type ListingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
    /**
     * Filter which Listing to delete.
     */
    where: ListingWhereUniqueInput
  }

  /**
   * Listing deleteMany
   */
  export type ListingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Listings to delete
     */
    where?: ListingWhereInput
    /**
     * Limit how many Listings to delete.
     */
    limit?: number
  }

  /**
   * Listing.orderItems
   */
  export type Listing$orderItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    cursor?: OrderItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * Listing without action
   */
  export type ListingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Listing
     */
    select?: ListingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Listing
     */
    omit?: ListingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ListingInclude<ExtArgs> | null
  }


  /**
   * Model Order
   */

  export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  export type OrderAvgAggregateOutputType = {
    totalAmountKobo: number | null
  }

  export type OrderSumAggregateOutputType = {
    totalAmountKobo: bigint | null
  }

  export type OrderMinAggregateOutputType = {
    id: string | null
    orderNumber: string | null
    buyerId: string | null
    customerName: string | null
    customerEmail: string | null
    customerPhone: string | null
    deliveryAddress: string | null
    deliveryCity: string | null
    deliveryState: string | null
    totalAmountKobo: bigint | null
    currency: string | null
    paystackRef: string | null
    paystackAccess: string | null
    isPaid: boolean | null
    paidAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrderMaxAggregateOutputType = {
    id: string | null
    orderNumber: string | null
    buyerId: string | null
    customerName: string | null
    customerEmail: string | null
    customerPhone: string | null
    deliveryAddress: string | null
    deliveryCity: string | null
    deliveryState: string | null
    totalAmountKobo: bigint | null
    currency: string | null
    paystackRef: string | null
    paystackAccess: string | null
    isPaid: boolean | null
    paidAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OrderCountAggregateOutputType = {
    id: number
    orderNumber: number
    buyerId: number
    customerName: number
    customerEmail: number
    customerPhone: number
    deliveryAddress: number
    deliveryCity: number
    deliveryState: number
    totalAmountKobo: number
    currency: number
    paystackRef: number
    paystackAccess: number
    isPaid: number
    paidAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OrderAvgAggregateInputType = {
    totalAmountKobo?: true
  }

  export type OrderSumAggregateInputType = {
    totalAmountKobo?: true
  }

  export type OrderMinAggregateInputType = {
    id?: true
    orderNumber?: true
    buyerId?: true
    customerName?: true
    customerEmail?: true
    customerPhone?: true
    deliveryAddress?: true
    deliveryCity?: true
    deliveryState?: true
    totalAmountKobo?: true
    currency?: true
    paystackRef?: true
    paystackAccess?: true
    isPaid?: true
    paidAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrderMaxAggregateInputType = {
    id?: true
    orderNumber?: true
    buyerId?: true
    customerName?: true
    customerEmail?: true
    customerPhone?: true
    deliveryAddress?: true
    deliveryCity?: true
    deliveryState?: true
    totalAmountKobo?: true
    currency?: true
    paystackRef?: true
    paystackAccess?: true
    isPaid?: true
    paidAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OrderCountAggregateInputType = {
    id?: true
    orderNumber?: true
    buyerId?: true
    customerName?: true
    customerEmail?: true
    customerPhone?: true
    deliveryAddress?: true
    deliveryCity?: true
    deliveryState?: true
    totalAmountKobo?: true
    currency?: true
    paystackRef?: true
    paystackAccess?: true
    isPaid?: true
    paidAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType
  }

  export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder[P]>
      : GetScalarType<T[P], AggregateOrder[P]>
  }




  export type OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]
    by: OrderScalarFieldEnum[] | OrderScalarFieldEnum
    having?: OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderCountAggregateInputType | true
    _avg?: OrderAvgAggregateInputType
    _sum?: OrderSumAggregateInputType
    _min?: OrderMinAggregateInputType
    _max?: OrderMaxAggregateInputType
  }

  export type OrderGroupByOutputType = {
    id: string
    orderNumber: string
    buyerId: string
    customerName: string | null
    customerEmail: string
    customerPhone: string | null
    deliveryAddress: string | null
    deliveryCity: string | null
    deliveryState: string | null
    totalAmountKobo: bigint
    currency: string
    paystackRef: string
    paystackAccess: string | null
    isPaid: boolean
    paidAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderGroupByOutputType[P]>
            : GetScalarType<T[P], OrderGroupByOutputType[P]>
        }
      >
    >


  export type OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderNumber?: boolean
    buyerId?: boolean
    customerName?: boolean
    customerEmail?: boolean
    customerPhone?: boolean
    deliveryAddress?: boolean
    deliveryCity?: boolean
    deliveryState?: boolean
    totalAmountKobo?: boolean
    currency?: boolean
    paystackRef?: boolean
    paystackAccess?: boolean
    isPaid?: boolean
    paidAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    buyer?: boolean | UserDefaultArgs<ExtArgs>
    subOrders?: boolean | Order$subOrdersArgs<ExtArgs>
    _count?: boolean | OrderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderNumber?: boolean
    buyerId?: boolean
    customerName?: boolean
    customerEmail?: boolean
    customerPhone?: boolean
    deliveryAddress?: boolean
    deliveryCity?: boolean
    deliveryState?: boolean
    totalAmountKobo?: boolean
    currency?: boolean
    paystackRef?: boolean
    paystackAccess?: boolean
    isPaid?: boolean
    paidAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    buyer?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderNumber?: boolean
    buyerId?: boolean
    customerName?: boolean
    customerEmail?: boolean
    customerPhone?: boolean
    deliveryAddress?: boolean
    deliveryCity?: boolean
    deliveryState?: boolean
    totalAmountKobo?: boolean
    currency?: boolean
    paystackRef?: boolean
    paystackAccess?: boolean
    isPaid?: boolean
    paidAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    buyer?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["order"]>

  export type OrderSelectScalar = {
    id?: boolean
    orderNumber?: boolean
    buyerId?: boolean
    customerName?: boolean
    customerEmail?: boolean
    customerPhone?: boolean
    deliveryAddress?: boolean
    deliveryCity?: boolean
    deliveryState?: boolean
    totalAmountKobo?: boolean
    currency?: boolean
    paystackRef?: boolean
    paystackAccess?: boolean
    isPaid?: boolean
    paidAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderNumber" | "buyerId" | "customerName" | "customerEmail" | "customerPhone" | "deliveryAddress" | "deliveryCity" | "deliveryState" | "totalAmountKobo" | "currency" | "paystackRef" | "paystackAccess" | "isPaid" | "paidAt" | "createdAt" | "updatedAt", ExtArgs["result"]["order"]>
  export type OrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buyer?: boolean | UserDefaultArgs<ExtArgs>
    subOrders?: boolean | Order$subOrdersArgs<ExtArgs>
    _count?: boolean | OrderCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buyer?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type OrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    buyer?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order"
    objects: {
      buyer: Prisma.$UserPayload<ExtArgs>
      subOrders: Prisma.$SubOrderPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderNumber: string
      buyerId: string
      customerName: string | null
      customerEmail: string
      customerPhone: string | null
      deliveryAddress: string | null
      deliveryCity: string | null
      deliveryState: string | null
      totalAmountKobo: bigint
      currency: string
      paystackRef: string
      paystackAccess: string | null
      isPaid: boolean
      paidAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["order"]>
    composites: {}
  }

  type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = $Result.GetResult<Prisma.$OrderPayload, S>

  type OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderCountAggregateInputType | true
    }

  export interface OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order'], meta: { name: 'Order' } }
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderFindManyArgs>(args?: SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     * 
     */
    create<T extends OrderCreateArgs>(args: SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderCreateManyArgs>(args?: SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orders and returns the data saved in the database.
     * @param {OrderCreateManyAndReturnArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     * 
     */
    delete<T extends OrderDeleteArgs>(args: SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderUpdateArgs>(args: SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderUpdateManyArgs>(args: SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders and returns the data updated in the database.
     * @param {OrderUpdateManyAndReturnArgs} args - Arguments to update many Orders.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OrderUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(
      args?: Subset<T, OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrderAggregateArgs>(args: Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>

    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderGroupByArgs['orderBy'] }
        : { orderBy?: OrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order model
   */
  readonly fields: OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    buyer<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    subOrders<T extends Order$subOrdersArgs<ExtArgs> = {}>(args?: Subset<T, Order$subOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Order model
   */
  interface OrderFieldRefs {
    readonly id: FieldRef<"Order", 'String'>
    readonly orderNumber: FieldRef<"Order", 'String'>
    readonly buyerId: FieldRef<"Order", 'String'>
    readonly customerName: FieldRef<"Order", 'String'>
    readonly customerEmail: FieldRef<"Order", 'String'>
    readonly customerPhone: FieldRef<"Order", 'String'>
    readonly deliveryAddress: FieldRef<"Order", 'String'>
    readonly deliveryCity: FieldRef<"Order", 'String'>
    readonly deliveryState: FieldRef<"Order", 'String'>
    readonly totalAmountKobo: FieldRef<"Order", 'BigInt'>
    readonly currency: FieldRef<"Order", 'String'>
    readonly paystackRef: FieldRef<"Order", 'String'>
    readonly paystackAccess: FieldRef<"Order", 'String'>
    readonly isPaid: FieldRef<"Order", 'Boolean'>
    readonly paidAt: FieldRef<"Order", 'DateTime'>
    readonly createdAt: FieldRef<"Order", 'DateTime'>
    readonly updatedAt: FieldRef<"Order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Order findUnique
   */
  export type OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findUniqueOrThrow
   */
  export type OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findFirst
   */
  export type OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findFirstOrThrow
   */
  export type OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findMany
   */
  export type OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order create
   */
  export type OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to create a Order.
     */
    data: XOR<OrderCreateInput, OrderUncheckedCreateInput>
  }

  /**
   * Order createMany
   */
  export type OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order createManyAndReturn
   */
  export type OrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Order update
   */
  export type OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The data needed to update a Order.
     */
    data: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
    /**
     * Choose, which Order to update.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order updateMany
   */
  export type OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order updateManyAndReturn
   */
  export type OrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Order upsert
   */
  export type OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: OrderWhereUniqueInput
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: XOR<OrderCreateInput, OrderUncheckedCreateInput>
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
  }

  /**
   * Order delete
   */
  export type OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
    /**
     * Filter which Order to delete.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order deleteMany
   */
  export type OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to delete.
     */
    limit?: number
  }

  /**
   * Order.subOrders
   */
  export type Order$subOrdersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    where?: SubOrderWhereInput
    orderBy?: SubOrderOrderByWithRelationInput | SubOrderOrderByWithRelationInput[]
    cursor?: SubOrderWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SubOrderScalarFieldEnum | SubOrderScalarFieldEnum[]
  }

  /**
   * Order without action
   */
  export type OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderInclude<ExtArgs> | null
  }


  /**
   * Model SubOrder
   */

  export type AggregateSubOrder = {
    _count: SubOrderCountAggregateOutputType | null
    _avg: SubOrderAvgAggregateOutputType | null
    _sum: SubOrderSumAggregateOutputType | null
    _min: SubOrderMinAggregateOutputType | null
    _max: SubOrderMaxAggregateOutputType | null
  }

  export type SubOrderAvgAggregateOutputType = {
    subtotalKobo: number | null
    deliveryFeeKobo: number | null
    platformFeeKobo: number | null
    vendorPayoutKobo: number | null
  }

  export type SubOrderSumAggregateOutputType = {
    subtotalKobo: bigint | null
    deliveryFeeKobo: bigint | null
    platformFeeKobo: bigint | null
    vendorPayoutKobo: bigint | null
  }

  export type SubOrderMinAggregateOutputType = {
    id: string | null
    orderId: string | null
    vendorId: string | null
    subtotalKobo: bigint | null
    deliveryFeeKobo: bigint | null
    platformFeeKobo: bigint | null
    vendorPayoutKobo: bigint | null
    status: $Enums.OrderStatus | null
    escrowStatus: $Enums.EscrowStatus | null
    bookingSlot: Date | null
    bookingNotes: string | null
    deliveredAt: Date | null
    confirmedAt: Date | null
    releasedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubOrderMaxAggregateOutputType = {
    id: string | null
    orderId: string | null
    vendorId: string | null
    subtotalKobo: bigint | null
    deliveryFeeKobo: bigint | null
    platformFeeKobo: bigint | null
    vendorPayoutKobo: bigint | null
    status: $Enums.OrderStatus | null
    escrowStatus: $Enums.EscrowStatus | null
    bookingSlot: Date | null
    bookingNotes: string | null
    deliveredAt: Date | null
    confirmedAt: Date | null
    releasedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubOrderCountAggregateOutputType = {
    id: number
    orderId: number
    vendorId: number
    subtotalKobo: number
    deliveryFeeKobo: number
    platformFeeKobo: number
    vendorPayoutKobo: number
    status: number
    escrowStatus: number
    bookingSlot: number
    bookingNotes: number
    deliveredAt: number
    confirmedAt: number
    releasedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SubOrderAvgAggregateInputType = {
    subtotalKobo?: true
    deliveryFeeKobo?: true
    platformFeeKobo?: true
    vendorPayoutKobo?: true
  }

  export type SubOrderSumAggregateInputType = {
    subtotalKobo?: true
    deliveryFeeKobo?: true
    platformFeeKobo?: true
    vendorPayoutKobo?: true
  }

  export type SubOrderMinAggregateInputType = {
    id?: true
    orderId?: true
    vendorId?: true
    subtotalKobo?: true
    deliveryFeeKobo?: true
    platformFeeKobo?: true
    vendorPayoutKobo?: true
    status?: true
    escrowStatus?: true
    bookingSlot?: true
    bookingNotes?: true
    deliveredAt?: true
    confirmedAt?: true
    releasedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubOrderMaxAggregateInputType = {
    id?: true
    orderId?: true
    vendorId?: true
    subtotalKobo?: true
    deliveryFeeKobo?: true
    platformFeeKobo?: true
    vendorPayoutKobo?: true
    status?: true
    escrowStatus?: true
    bookingSlot?: true
    bookingNotes?: true
    deliveredAt?: true
    confirmedAt?: true
    releasedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubOrderCountAggregateInputType = {
    id?: true
    orderId?: true
    vendorId?: true
    subtotalKobo?: true
    deliveryFeeKobo?: true
    platformFeeKobo?: true
    vendorPayoutKobo?: true
    status?: true
    escrowStatus?: true
    bookingSlot?: true
    bookingNotes?: true
    deliveredAt?: true
    confirmedAt?: true
    releasedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SubOrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SubOrder to aggregate.
     */
    where?: SubOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubOrders to fetch.
     */
    orderBy?: SubOrderOrderByWithRelationInput | SubOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SubOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SubOrders
    **/
    _count?: true | SubOrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SubOrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SubOrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SubOrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SubOrderMaxAggregateInputType
  }

  export type GetSubOrderAggregateType<T extends SubOrderAggregateArgs> = {
        [P in keyof T & keyof AggregateSubOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSubOrder[P]>
      : GetScalarType<T[P], AggregateSubOrder[P]>
  }




  export type SubOrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubOrderWhereInput
    orderBy?: SubOrderOrderByWithAggregationInput | SubOrderOrderByWithAggregationInput[]
    by: SubOrderScalarFieldEnum[] | SubOrderScalarFieldEnum
    having?: SubOrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SubOrderCountAggregateInputType | true
    _avg?: SubOrderAvgAggregateInputType
    _sum?: SubOrderSumAggregateInputType
    _min?: SubOrderMinAggregateInputType
    _max?: SubOrderMaxAggregateInputType
  }

  export type SubOrderGroupByOutputType = {
    id: string
    orderId: string
    vendorId: string
    subtotalKobo: bigint
    deliveryFeeKobo: bigint
    platformFeeKobo: bigint
    vendorPayoutKobo: bigint
    status: $Enums.OrderStatus
    escrowStatus: $Enums.EscrowStatus
    bookingSlot: Date | null
    bookingNotes: string | null
    deliveredAt: Date | null
    confirmedAt: Date | null
    releasedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: SubOrderCountAggregateOutputType | null
    _avg: SubOrderAvgAggregateOutputType | null
    _sum: SubOrderSumAggregateOutputType | null
    _min: SubOrderMinAggregateOutputType | null
    _max: SubOrderMaxAggregateOutputType | null
  }

  type GetSubOrderGroupByPayload<T extends SubOrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SubOrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SubOrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SubOrderGroupByOutputType[P]>
            : GetScalarType<T[P], SubOrderGroupByOutputType[P]>
        }
      >
    >


  export type SubOrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    vendorId?: boolean
    subtotalKobo?: boolean
    deliveryFeeKobo?: boolean
    platformFeeKobo?: boolean
    vendorPayoutKobo?: boolean
    status?: boolean
    escrowStatus?: boolean
    bookingSlot?: boolean
    bookingNotes?: boolean
    deliveredAt?: boolean
    confirmedAt?: boolean
    releasedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    items?: boolean | SubOrder$itemsArgs<ExtArgs>
    disputes?: boolean | SubOrder$disputesArgs<ExtArgs>
    ledgerEntries?: boolean | SubOrder$ledgerEntriesArgs<ExtArgs>
    _count?: boolean | SubOrderCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subOrder"]>

  export type SubOrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    vendorId?: boolean
    subtotalKobo?: boolean
    deliveryFeeKobo?: boolean
    platformFeeKobo?: boolean
    vendorPayoutKobo?: boolean
    status?: boolean
    escrowStatus?: boolean
    bookingSlot?: boolean
    bookingNotes?: boolean
    deliveredAt?: boolean
    confirmedAt?: boolean
    releasedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subOrder"]>

  export type SubOrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    orderId?: boolean
    vendorId?: boolean
    subtotalKobo?: boolean
    deliveryFeeKobo?: boolean
    platformFeeKobo?: boolean
    vendorPayoutKobo?: boolean
    status?: boolean
    escrowStatus?: boolean
    bookingSlot?: boolean
    bookingNotes?: boolean
    deliveredAt?: boolean
    confirmedAt?: boolean
    releasedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    order?: boolean | OrderDefaultArgs<ExtArgs>
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subOrder"]>

  export type SubOrderSelectScalar = {
    id?: boolean
    orderId?: boolean
    vendorId?: boolean
    subtotalKobo?: boolean
    deliveryFeeKobo?: boolean
    platformFeeKobo?: boolean
    vendorPayoutKobo?: boolean
    status?: boolean
    escrowStatus?: boolean
    bookingSlot?: boolean
    bookingNotes?: boolean
    deliveredAt?: boolean
    confirmedAt?: boolean
    releasedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SubOrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "orderId" | "vendorId" | "subtotalKobo" | "deliveryFeeKobo" | "platformFeeKobo" | "vendorPayoutKobo" | "status" | "escrowStatus" | "bookingSlot" | "bookingNotes" | "deliveredAt" | "confirmedAt" | "releasedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["subOrder"]>
  export type SubOrderInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    items?: boolean | SubOrder$itemsArgs<ExtArgs>
    disputes?: boolean | SubOrder$disputesArgs<ExtArgs>
    ledgerEntries?: boolean | SubOrder$ledgerEntriesArgs<ExtArgs>
    _count?: boolean | SubOrderCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SubOrderIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
  }
  export type SubOrderIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    order?: boolean | OrderDefaultArgs<ExtArgs>
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
  }

  export type $SubOrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SubOrder"
    objects: {
      order: Prisma.$OrderPayload<ExtArgs>
      vendor: Prisma.$VendorPayload<ExtArgs>
      items: Prisma.$OrderItemPayload<ExtArgs>[]
      disputes: Prisma.$DisputePayload<ExtArgs>[]
      ledgerEntries: Prisma.$WalletLedgerPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      orderId: string
      vendorId: string
      subtotalKobo: bigint
      deliveryFeeKobo: bigint
      platformFeeKobo: bigint
      vendorPayoutKobo: bigint
      status: $Enums.OrderStatus
      escrowStatus: $Enums.EscrowStatus
      bookingSlot: Date | null
      bookingNotes: string | null
      deliveredAt: Date | null
      confirmedAt: Date | null
      releasedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["subOrder"]>
    composites: {}
  }

  type SubOrderGetPayload<S extends boolean | null | undefined | SubOrderDefaultArgs> = $Result.GetResult<Prisma.$SubOrderPayload, S>

  type SubOrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SubOrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SubOrderCountAggregateInputType | true
    }

  export interface SubOrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SubOrder'], meta: { name: 'SubOrder' } }
    /**
     * Find zero or one SubOrder that matches the filter.
     * @param {SubOrderFindUniqueArgs} args - Arguments to find a SubOrder
     * @example
     * // Get one SubOrder
     * const subOrder = await prisma.subOrder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SubOrderFindUniqueArgs>(args: SelectSubset<T, SubOrderFindUniqueArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SubOrder that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SubOrderFindUniqueOrThrowArgs} args - Arguments to find a SubOrder
     * @example
     * // Get one SubOrder
     * const subOrder = await prisma.subOrder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SubOrderFindUniqueOrThrowArgs>(args: SelectSubset<T, SubOrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SubOrder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubOrderFindFirstArgs} args - Arguments to find a SubOrder
     * @example
     * // Get one SubOrder
     * const subOrder = await prisma.subOrder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SubOrderFindFirstArgs>(args?: SelectSubset<T, SubOrderFindFirstArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SubOrder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubOrderFindFirstOrThrowArgs} args - Arguments to find a SubOrder
     * @example
     * // Get one SubOrder
     * const subOrder = await prisma.subOrder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SubOrderFindFirstOrThrowArgs>(args?: SelectSubset<T, SubOrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SubOrders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubOrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SubOrders
     * const subOrders = await prisma.subOrder.findMany()
     * 
     * // Get first 10 SubOrders
     * const subOrders = await prisma.subOrder.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const subOrderWithIdOnly = await prisma.subOrder.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SubOrderFindManyArgs>(args?: SelectSubset<T, SubOrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SubOrder.
     * @param {SubOrderCreateArgs} args - Arguments to create a SubOrder.
     * @example
     * // Create one SubOrder
     * const SubOrder = await prisma.subOrder.create({
     *   data: {
     *     // ... data to create a SubOrder
     *   }
     * })
     * 
     */
    create<T extends SubOrderCreateArgs>(args: SelectSubset<T, SubOrderCreateArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SubOrders.
     * @param {SubOrderCreateManyArgs} args - Arguments to create many SubOrders.
     * @example
     * // Create many SubOrders
     * const subOrder = await prisma.subOrder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SubOrderCreateManyArgs>(args?: SelectSubset<T, SubOrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SubOrders and returns the data saved in the database.
     * @param {SubOrderCreateManyAndReturnArgs} args - Arguments to create many SubOrders.
     * @example
     * // Create many SubOrders
     * const subOrder = await prisma.subOrder.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SubOrders and only return the `id`
     * const subOrderWithIdOnly = await prisma.subOrder.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SubOrderCreateManyAndReturnArgs>(args?: SelectSubset<T, SubOrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SubOrder.
     * @param {SubOrderDeleteArgs} args - Arguments to delete one SubOrder.
     * @example
     * // Delete one SubOrder
     * const SubOrder = await prisma.subOrder.delete({
     *   where: {
     *     // ... filter to delete one SubOrder
     *   }
     * })
     * 
     */
    delete<T extends SubOrderDeleteArgs>(args: SelectSubset<T, SubOrderDeleteArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SubOrder.
     * @param {SubOrderUpdateArgs} args - Arguments to update one SubOrder.
     * @example
     * // Update one SubOrder
     * const subOrder = await prisma.subOrder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SubOrderUpdateArgs>(args: SelectSubset<T, SubOrderUpdateArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SubOrders.
     * @param {SubOrderDeleteManyArgs} args - Arguments to filter SubOrders to delete.
     * @example
     * // Delete a few SubOrders
     * const { count } = await prisma.subOrder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SubOrderDeleteManyArgs>(args?: SelectSubset<T, SubOrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SubOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubOrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SubOrders
     * const subOrder = await prisma.subOrder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SubOrderUpdateManyArgs>(args: SelectSubset<T, SubOrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SubOrders and returns the data updated in the database.
     * @param {SubOrderUpdateManyAndReturnArgs} args - Arguments to update many SubOrders.
     * @example
     * // Update many SubOrders
     * const subOrder = await prisma.subOrder.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SubOrders and only return the `id`
     * const subOrderWithIdOnly = await prisma.subOrder.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SubOrderUpdateManyAndReturnArgs>(args: SelectSubset<T, SubOrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SubOrder.
     * @param {SubOrderUpsertArgs} args - Arguments to update or create a SubOrder.
     * @example
     * // Update or create a SubOrder
     * const subOrder = await prisma.subOrder.upsert({
     *   create: {
     *     // ... data to create a SubOrder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SubOrder we want to update
     *   }
     * })
     */
    upsert<T extends SubOrderUpsertArgs>(args: SelectSubset<T, SubOrderUpsertArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SubOrders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubOrderCountArgs} args - Arguments to filter SubOrders to count.
     * @example
     * // Count the number of SubOrders
     * const count = await prisma.subOrder.count({
     *   where: {
     *     // ... the filter for the SubOrders we want to count
     *   }
     * })
    **/
    count<T extends SubOrderCountArgs>(
      args?: Subset<T, SubOrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SubOrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SubOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubOrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SubOrderAggregateArgs>(args: Subset<T, SubOrderAggregateArgs>): Prisma.PrismaPromise<GetSubOrderAggregateType<T>>

    /**
     * Group by SubOrder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubOrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SubOrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SubOrderGroupByArgs['orderBy'] }
        : { orderBy?: SubOrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SubOrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SubOrder model
   */
  readonly fields: SubOrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SubOrder.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SubOrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    order<T extends OrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OrderDefaultArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    vendor<T extends VendorDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VendorDefaultArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    items<T extends SubOrder$itemsArgs<ExtArgs> = {}>(args?: Subset<T, SubOrder$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    disputes<T extends SubOrder$disputesArgs<ExtArgs> = {}>(args?: Subset<T, SubOrder$disputesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ledgerEntries<T extends SubOrder$ledgerEntriesArgs<ExtArgs> = {}>(args?: Subset<T, SubOrder$ledgerEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SubOrder model
   */
  interface SubOrderFieldRefs {
    readonly id: FieldRef<"SubOrder", 'String'>
    readonly orderId: FieldRef<"SubOrder", 'String'>
    readonly vendorId: FieldRef<"SubOrder", 'String'>
    readonly subtotalKobo: FieldRef<"SubOrder", 'BigInt'>
    readonly deliveryFeeKobo: FieldRef<"SubOrder", 'BigInt'>
    readonly platformFeeKobo: FieldRef<"SubOrder", 'BigInt'>
    readonly vendorPayoutKobo: FieldRef<"SubOrder", 'BigInt'>
    readonly status: FieldRef<"SubOrder", 'OrderStatus'>
    readonly escrowStatus: FieldRef<"SubOrder", 'EscrowStatus'>
    readonly bookingSlot: FieldRef<"SubOrder", 'DateTime'>
    readonly bookingNotes: FieldRef<"SubOrder", 'String'>
    readonly deliveredAt: FieldRef<"SubOrder", 'DateTime'>
    readonly confirmedAt: FieldRef<"SubOrder", 'DateTime'>
    readonly releasedAt: FieldRef<"SubOrder", 'DateTime'>
    readonly createdAt: FieldRef<"SubOrder", 'DateTime'>
    readonly updatedAt: FieldRef<"SubOrder", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SubOrder findUnique
   */
  export type SubOrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * Filter, which SubOrder to fetch.
     */
    where: SubOrderWhereUniqueInput
  }

  /**
   * SubOrder findUniqueOrThrow
   */
  export type SubOrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * Filter, which SubOrder to fetch.
     */
    where: SubOrderWhereUniqueInput
  }

  /**
   * SubOrder findFirst
   */
  export type SubOrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * Filter, which SubOrder to fetch.
     */
    where?: SubOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubOrders to fetch.
     */
    orderBy?: SubOrderOrderByWithRelationInput | SubOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SubOrders.
     */
    cursor?: SubOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SubOrders.
     */
    distinct?: SubOrderScalarFieldEnum | SubOrderScalarFieldEnum[]
  }

  /**
   * SubOrder findFirstOrThrow
   */
  export type SubOrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * Filter, which SubOrder to fetch.
     */
    where?: SubOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubOrders to fetch.
     */
    orderBy?: SubOrderOrderByWithRelationInput | SubOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SubOrders.
     */
    cursor?: SubOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SubOrders.
     */
    distinct?: SubOrderScalarFieldEnum | SubOrderScalarFieldEnum[]
  }

  /**
   * SubOrder findMany
   */
  export type SubOrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * Filter, which SubOrders to fetch.
     */
    where?: SubOrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SubOrders to fetch.
     */
    orderBy?: SubOrderOrderByWithRelationInput | SubOrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SubOrders.
     */
    cursor?: SubOrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SubOrders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SubOrders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SubOrders.
     */
    distinct?: SubOrderScalarFieldEnum | SubOrderScalarFieldEnum[]
  }

  /**
   * SubOrder create
   */
  export type SubOrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * The data needed to create a SubOrder.
     */
    data: XOR<SubOrderCreateInput, SubOrderUncheckedCreateInput>
  }

  /**
   * SubOrder createMany
   */
  export type SubOrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SubOrders.
     */
    data: SubOrderCreateManyInput | SubOrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SubOrder createManyAndReturn
   */
  export type SubOrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * The data used to create many SubOrders.
     */
    data: SubOrderCreateManyInput | SubOrderCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SubOrder update
   */
  export type SubOrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * The data needed to update a SubOrder.
     */
    data: XOR<SubOrderUpdateInput, SubOrderUncheckedUpdateInput>
    /**
     * Choose, which SubOrder to update.
     */
    where: SubOrderWhereUniqueInput
  }

  /**
   * SubOrder updateMany
   */
  export type SubOrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SubOrders.
     */
    data: XOR<SubOrderUpdateManyMutationInput, SubOrderUncheckedUpdateManyInput>
    /**
     * Filter which SubOrders to update
     */
    where?: SubOrderWhereInput
    /**
     * Limit how many SubOrders to update.
     */
    limit?: number
  }

  /**
   * SubOrder updateManyAndReturn
   */
  export type SubOrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * The data used to update SubOrders.
     */
    data: XOR<SubOrderUpdateManyMutationInput, SubOrderUncheckedUpdateManyInput>
    /**
     * Filter which SubOrders to update
     */
    where?: SubOrderWhereInput
    /**
     * Limit how many SubOrders to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SubOrder upsert
   */
  export type SubOrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * The filter to search for the SubOrder to update in case it exists.
     */
    where: SubOrderWhereUniqueInput
    /**
     * In case the SubOrder found by the `where` argument doesn't exist, create a new SubOrder with this data.
     */
    create: XOR<SubOrderCreateInput, SubOrderUncheckedCreateInput>
    /**
     * In case the SubOrder was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SubOrderUpdateInput, SubOrderUncheckedUpdateInput>
  }

  /**
   * SubOrder delete
   */
  export type SubOrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    /**
     * Filter which SubOrder to delete.
     */
    where: SubOrderWhereUniqueInput
  }

  /**
   * SubOrder deleteMany
   */
  export type SubOrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SubOrders to delete
     */
    where?: SubOrderWhereInput
    /**
     * Limit how many SubOrders to delete.
     */
    limit?: number
  }

  /**
   * SubOrder.items
   */
  export type SubOrder$itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    cursor?: OrderItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * SubOrder.disputes
   */
  export type SubOrder$disputesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    where?: DisputeWhereInput
    orderBy?: DisputeOrderByWithRelationInput | DisputeOrderByWithRelationInput[]
    cursor?: DisputeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DisputeScalarFieldEnum | DisputeScalarFieldEnum[]
  }

  /**
   * SubOrder.ledgerEntries
   */
  export type SubOrder$ledgerEntriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    where?: WalletLedgerWhereInput
    orderBy?: WalletLedgerOrderByWithRelationInput | WalletLedgerOrderByWithRelationInput[]
    cursor?: WalletLedgerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WalletLedgerScalarFieldEnum | WalletLedgerScalarFieldEnum[]
  }

  /**
   * SubOrder without action
   */
  export type SubOrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
  }


  /**
   * Model OrderItem
   */

  export type AggregateOrderItem = {
    _count: OrderItemCountAggregateOutputType | null
    _avg: OrderItemAvgAggregateOutputType | null
    _sum: OrderItemSumAggregateOutputType | null
    _min: OrderItemMinAggregateOutputType | null
    _max: OrderItemMaxAggregateOutputType | null
  }

  export type OrderItemAvgAggregateOutputType = {
    unitPriceKobo: number | null
    quantity: number | null
  }

  export type OrderItemSumAggregateOutputType = {
    unitPriceKobo: bigint | null
    quantity: number | null
  }

  export type OrderItemMinAggregateOutputType = {
    id: string | null
    subOrderId: string | null
    listingId: string | null
    titleSnapshot: string | null
    unitPriceKobo: bigint | null
    quantity: number | null
    fulfillment: $Enums.FulfillmentType | null
  }

  export type OrderItemMaxAggregateOutputType = {
    id: string | null
    subOrderId: string | null
    listingId: string | null
    titleSnapshot: string | null
    unitPriceKobo: bigint | null
    quantity: number | null
    fulfillment: $Enums.FulfillmentType | null
  }

  export type OrderItemCountAggregateOutputType = {
    id: number
    subOrderId: number
    listingId: number
    titleSnapshot: number
    unitPriceKobo: number
    quantity: number
    fulfillment: number
    _all: number
  }


  export type OrderItemAvgAggregateInputType = {
    unitPriceKobo?: true
    quantity?: true
  }

  export type OrderItemSumAggregateInputType = {
    unitPriceKobo?: true
    quantity?: true
  }

  export type OrderItemMinAggregateInputType = {
    id?: true
    subOrderId?: true
    listingId?: true
    titleSnapshot?: true
    unitPriceKobo?: true
    quantity?: true
    fulfillment?: true
  }

  export type OrderItemMaxAggregateInputType = {
    id?: true
    subOrderId?: true
    listingId?: true
    titleSnapshot?: true
    unitPriceKobo?: true
    quantity?: true
    fulfillment?: true
  }

  export type OrderItemCountAggregateInputType = {
    id?: true
    subOrderId?: true
    listingId?: true
    titleSnapshot?: true
    unitPriceKobo?: true
    quantity?: true
    fulfillment?: true
    _all?: true
  }

  export type OrderItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderItem to aggregate.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OrderItems
    **/
    _count?: true | OrderItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderItemMaxAggregateInputType
  }

  export type GetOrderItemAggregateType<T extends OrderItemAggregateArgs> = {
        [P in keyof T & keyof AggregateOrderItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrderItem[P]>
      : GetScalarType<T[P], AggregateOrderItem[P]>
  }




  export type OrderItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderItemWhereInput
    orderBy?: OrderItemOrderByWithAggregationInput | OrderItemOrderByWithAggregationInput[]
    by: OrderItemScalarFieldEnum[] | OrderItemScalarFieldEnum
    having?: OrderItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderItemCountAggregateInputType | true
    _avg?: OrderItemAvgAggregateInputType
    _sum?: OrderItemSumAggregateInputType
    _min?: OrderItemMinAggregateInputType
    _max?: OrderItemMaxAggregateInputType
  }

  export type OrderItemGroupByOutputType = {
    id: string
    subOrderId: string
    listingId: string
    titleSnapshot: string
    unitPriceKobo: bigint
    quantity: number
    fulfillment: $Enums.FulfillmentType
    _count: OrderItemCountAggregateOutputType | null
    _avg: OrderItemAvgAggregateOutputType | null
    _sum: OrderItemSumAggregateOutputType | null
    _min: OrderItemMinAggregateOutputType | null
    _max: OrderItemMaxAggregateOutputType | null
  }

  type GetOrderItemGroupByPayload<T extends OrderItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderItemGroupByOutputType[P]>
            : GetScalarType<T[P], OrderItemGroupByOutputType[P]>
        }
      >
    >


  export type OrderItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subOrderId?: boolean
    listingId?: boolean
    titleSnapshot?: boolean
    unitPriceKobo?: boolean
    quantity?: boolean
    fulfillment?: boolean
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
    listing?: boolean | ListingDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subOrderId?: boolean
    listingId?: boolean
    titleSnapshot?: boolean
    unitPriceKobo?: boolean
    quantity?: boolean
    fulfillment?: boolean
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
    listing?: boolean | ListingDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subOrderId?: boolean
    listingId?: boolean
    titleSnapshot?: boolean
    unitPriceKobo?: boolean
    quantity?: boolean
    fulfillment?: boolean
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
    listing?: boolean | ListingDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["orderItem"]>

  export type OrderItemSelectScalar = {
    id?: boolean
    subOrderId?: boolean
    listingId?: boolean
    titleSnapshot?: boolean
    unitPriceKobo?: boolean
    quantity?: boolean
    fulfillment?: boolean
  }

  export type OrderItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "subOrderId" | "listingId" | "titleSnapshot" | "unitPriceKobo" | "quantity" | "fulfillment", ExtArgs["result"]["orderItem"]>
  export type OrderItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
    listing?: boolean | ListingDefaultArgs<ExtArgs>
  }
  export type OrderItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
    listing?: boolean | ListingDefaultArgs<ExtArgs>
  }
  export type OrderItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
    listing?: boolean | ListingDefaultArgs<ExtArgs>
  }

  export type $OrderItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OrderItem"
    objects: {
      subOrder: Prisma.$SubOrderPayload<ExtArgs>
      listing: Prisma.$ListingPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      subOrderId: string
      listingId: string
      titleSnapshot: string
      unitPriceKobo: bigint
      quantity: number
      fulfillment: $Enums.FulfillmentType
    }, ExtArgs["result"]["orderItem"]>
    composites: {}
  }

  type OrderItemGetPayload<S extends boolean | null | undefined | OrderItemDefaultArgs> = $Result.GetResult<Prisma.$OrderItemPayload, S>

  type OrderItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderItemCountAggregateInputType | true
    }

  export interface OrderItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OrderItem'], meta: { name: 'OrderItem' } }
    /**
     * Find zero or one OrderItem that matches the filter.
     * @param {OrderItemFindUniqueArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderItemFindUniqueArgs>(args: SelectSubset<T, OrderItemFindUniqueArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OrderItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderItemFindUniqueOrThrowArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderItemFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindFirstArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderItemFindFirstArgs>(args?: SelectSubset<T, OrderItemFindFirstArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OrderItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindFirstOrThrowArgs} args - Arguments to find a OrderItem
     * @example
     * // Get one OrderItem
     * const orderItem = await prisma.orderItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderItemFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OrderItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OrderItems
     * const orderItems = await prisma.orderItem.findMany()
     * 
     * // Get first 10 OrderItems
     * const orderItems = await prisma.orderItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderItemFindManyArgs>(args?: SelectSubset<T, OrderItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OrderItem.
     * @param {OrderItemCreateArgs} args - Arguments to create a OrderItem.
     * @example
     * // Create one OrderItem
     * const OrderItem = await prisma.orderItem.create({
     *   data: {
     *     // ... data to create a OrderItem
     *   }
     * })
     * 
     */
    create<T extends OrderItemCreateArgs>(args: SelectSubset<T, OrderItemCreateArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OrderItems.
     * @param {OrderItemCreateManyArgs} args - Arguments to create many OrderItems.
     * @example
     * // Create many OrderItems
     * const orderItem = await prisma.orderItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderItemCreateManyArgs>(args?: SelectSubset<T, OrderItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OrderItems and returns the data saved in the database.
     * @param {OrderItemCreateManyAndReturnArgs} args - Arguments to create many OrderItems.
     * @example
     * // Create many OrderItems
     * const orderItem = await prisma.orderItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OrderItems and only return the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderItemCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OrderItem.
     * @param {OrderItemDeleteArgs} args - Arguments to delete one OrderItem.
     * @example
     * // Delete one OrderItem
     * const OrderItem = await prisma.orderItem.delete({
     *   where: {
     *     // ... filter to delete one OrderItem
     *   }
     * })
     * 
     */
    delete<T extends OrderItemDeleteArgs>(args: SelectSubset<T, OrderItemDeleteArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OrderItem.
     * @param {OrderItemUpdateArgs} args - Arguments to update one OrderItem.
     * @example
     * // Update one OrderItem
     * const orderItem = await prisma.orderItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderItemUpdateArgs>(args: SelectSubset<T, OrderItemUpdateArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OrderItems.
     * @param {OrderItemDeleteManyArgs} args - Arguments to filter OrderItems to delete.
     * @example
     * // Delete a few OrderItems
     * const { count } = await prisma.orderItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderItemDeleteManyArgs>(args?: SelectSubset<T, OrderItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OrderItems
     * const orderItem = await prisma.orderItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderItemUpdateManyArgs>(args: SelectSubset<T, OrderItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OrderItems and returns the data updated in the database.
     * @param {OrderItemUpdateManyAndReturnArgs} args - Arguments to update many OrderItems.
     * @example
     * // Update many OrderItems
     * const orderItem = await prisma.orderItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OrderItems and only return the `id`
     * const orderItemWithIdOnly = await prisma.orderItem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OrderItemUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OrderItem.
     * @param {OrderItemUpsertArgs} args - Arguments to update or create a OrderItem.
     * @example
     * // Update or create a OrderItem
     * const orderItem = await prisma.orderItem.upsert({
     *   create: {
     *     // ... data to create a OrderItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OrderItem we want to update
     *   }
     * })
     */
    upsert<T extends OrderItemUpsertArgs>(args: SelectSubset<T, OrderItemUpsertArgs<ExtArgs>>): Prisma__OrderItemClient<$Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OrderItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemCountArgs} args - Arguments to filter OrderItems to count.
     * @example
     * // Count the number of OrderItems
     * const count = await prisma.orderItem.count({
     *   where: {
     *     // ... the filter for the OrderItems we want to count
     *   }
     * })
    **/
    count<T extends OrderItemCountArgs>(
      args?: Subset<T, OrderItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrderItemAggregateArgs>(args: Subset<T, OrderItemAggregateArgs>): Prisma.PrismaPromise<GetOrderItemAggregateType<T>>

    /**
     * Group by OrderItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrderItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderItemGroupByArgs['orderBy'] }
        : { orderBy?: OrderItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrderItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OrderItem model
   */
  readonly fields: OrderItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OrderItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    subOrder<T extends SubOrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SubOrderDefaultArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    listing<T extends ListingDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ListingDefaultArgs<ExtArgs>>): Prisma__ListingClient<$Result.GetResult<Prisma.$ListingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OrderItem model
   */
  interface OrderItemFieldRefs {
    readonly id: FieldRef<"OrderItem", 'String'>
    readonly subOrderId: FieldRef<"OrderItem", 'String'>
    readonly listingId: FieldRef<"OrderItem", 'String'>
    readonly titleSnapshot: FieldRef<"OrderItem", 'String'>
    readonly unitPriceKobo: FieldRef<"OrderItem", 'BigInt'>
    readonly quantity: FieldRef<"OrderItem", 'Int'>
    readonly fulfillment: FieldRef<"OrderItem", 'FulfillmentType'>
  }
    

  // Custom InputTypes
  /**
   * OrderItem findUnique
   */
  export type OrderItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem findUniqueOrThrow
   */
  export type OrderItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem findFirst
   */
  export type OrderItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderItems.
     */
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem findFirstOrThrow
   */
  export type OrderItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItem to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderItems.
     */
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem findMany
   */
  export type OrderItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter, which OrderItems to fetch.
     */
    where?: OrderItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OrderItems to fetch.
     */
    orderBy?: OrderItemOrderByWithRelationInput | OrderItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OrderItems.
     */
    cursor?: OrderItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OrderItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OrderItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OrderItems.
     */
    distinct?: OrderItemScalarFieldEnum | OrderItemScalarFieldEnum[]
  }

  /**
   * OrderItem create
   */
  export type OrderItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The data needed to create a OrderItem.
     */
    data: XOR<OrderItemCreateInput, OrderItemUncheckedCreateInput>
  }

  /**
   * OrderItem createMany
   */
  export type OrderItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OrderItems.
     */
    data: OrderItemCreateManyInput | OrderItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OrderItem createManyAndReturn
   */
  export type OrderItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * The data used to create many OrderItems.
     */
    data: OrderItemCreateManyInput | OrderItemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderItem update
   */
  export type OrderItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The data needed to update a OrderItem.
     */
    data: XOR<OrderItemUpdateInput, OrderItemUncheckedUpdateInput>
    /**
     * Choose, which OrderItem to update.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem updateMany
   */
  export type OrderItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OrderItems.
     */
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyInput>
    /**
     * Filter which OrderItems to update
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to update.
     */
    limit?: number
  }

  /**
   * OrderItem updateManyAndReturn
   */
  export type OrderItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * The data used to update OrderItems.
     */
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyInput>
    /**
     * Filter which OrderItems to update
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * OrderItem upsert
   */
  export type OrderItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * The filter to search for the OrderItem to update in case it exists.
     */
    where: OrderItemWhereUniqueInput
    /**
     * In case the OrderItem found by the `where` argument doesn't exist, create a new OrderItem with this data.
     */
    create: XOR<OrderItemCreateInput, OrderItemUncheckedCreateInput>
    /**
     * In case the OrderItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderItemUpdateInput, OrderItemUncheckedUpdateInput>
  }

  /**
   * OrderItem delete
   */
  export type OrderItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
    /**
     * Filter which OrderItem to delete.
     */
    where: OrderItemWhereUniqueInput
  }

  /**
   * OrderItem deleteMany
   */
  export type OrderItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OrderItems to delete
     */
    where?: OrderItemWhereInput
    /**
     * Limit how many OrderItems to delete.
     */
    limit?: number
  }

  /**
   * OrderItem without action
   */
  export type OrderItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OrderItem
     */
    select?: OrderItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OrderItem
     */
    omit?: OrderItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OrderItemInclude<ExtArgs> | null
  }


  /**
   * Model WalletLedger
   */

  export type AggregateWalletLedger = {
    _count: WalletLedgerCountAggregateOutputType | null
    _avg: WalletLedgerAvgAggregateOutputType | null
    _sum: WalletLedgerSumAggregateOutputType | null
    _min: WalletLedgerMinAggregateOutputType | null
    _max: WalletLedgerMaxAggregateOutputType | null
  }

  export type WalletLedgerAvgAggregateOutputType = {
    amountKobo: number | null
  }

  export type WalletLedgerSumAggregateOutputType = {
    amountKobo: bigint | null
  }

  export type WalletLedgerMinAggregateOutputType = {
    id: string | null
    vendorId: string | null
    subOrderId: string | null
    type: $Enums.LedgerEntryType | null
    amountKobo: bigint | null
    description: string | null
    reference: string | null
    createdAt: Date | null
  }

  export type WalletLedgerMaxAggregateOutputType = {
    id: string | null
    vendorId: string | null
    subOrderId: string | null
    type: $Enums.LedgerEntryType | null
    amountKobo: bigint | null
    description: string | null
    reference: string | null
    createdAt: Date | null
  }

  export type WalletLedgerCountAggregateOutputType = {
    id: number
    vendorId: number
    subOrderId: number
    type: number
    amountKobo: number
    description: number
    reference: number
    createdAt: number
    _all: number
  }


  export type WalletLedgerAvgAggregateInputType = {
    amountKobo?: true
  }

  export type WalletLedgerSumAggregateInputType = {
    amountKobo?: true
  }

  export type WalletLedgerMinAggregateInputType = {
    id?: true
    vendorId?: true
    subOrderId?: true
    type?: true
    amountKobo?: true
    description?: true
    reference?: true
    createdAt?: true
  }

  export type WalletLedgerMaxAggregateInputType = {
    id?: true
    vendorId?: true
    subOrderId?: true
    type?: true
    amountKobo?: true
    description?: true
    reference?: true
    createdAt?: true
  }

  export type WalletLedgerCountAggregateInputType = {
    id?: true
    vendorId?: true
    subOrderId?: true
    type?: true
    amountKobo?: true
    description?: true
    reference?: true
    createdAt?: true
    _all?: true
  }

  export type WalletLedgerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WalletLedger to aggregate.
     */
    where?: WalletLedgerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletLedgers to fetch.
     */
    orderBy?: WalletLedgerOrderByWithRelationInput | WalletLedgerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WalletLedgerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletLedgers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletLedgers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WalletLedgers
    **/
    _count?: true | WalletLedgerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WalletLedgerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WalletLedgerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WalletLedgerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WalletLedgerMaxAggregateInputType
  }

  export type GetWalletLedgerAggregateType<T extends WalletLedgerAggregateArgs> = {
        [P in keyof T & keyof AggregateWalletLedger]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWalletLedger[P]>
      : GetScalarType<T[P], AggregateWalletLedger[P]>
  }




  export type WalletLedgerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WalletLedgerWhereInput
    orderBy?: WalletLedgerOrderByWithAggregationInput | WalletLedgerOrderByWithAggregationInput[]
    by: WalletLedgerScalarFieldEnum[] | WalletLedgerScalarFieldEnum
    having?: WalletLedgerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WalletLedgerCountAggregateInputType | true
    _avg?: WalletLedgerAvgAggregateInputType
    _sum?: WalletLedgerSumAggregateInputType
    _min?: WalletLedgerMinAggregateInputType
    _max?: WalletLedgerMaxAggregateInputType
  }

  export type WalletLedgerGroupByOutputType = {
    id: string
    vendorId: string
    subOrderId: string | null
    type: $Enums.LedgerEntryType
    amountKobo: bigint
    description: string
    reference: string | null
    createdAt: Date
    _count: WalletLedgerCountAggregateOutputType | null
    _avg: WalletLedgerAvgAggregateOutputType | null
    _sum: WalletLedgerSumAggregateOutputType | null
    _min: WalletLedgerMinAggregateOutputType | null
    _max: WalletLedgerMaxAggregateOutputType | null
  }

  type GetWalletLedgerGroupByPayload<T extends WalletLedgerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WalletLedgerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WalletLedgerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WalletLedgerGroupByOutputType[P]>
            : GetScalarType<T[P], WalletLedgerGroupByOutputType[P]>
        }
      >
    >


  export type WalletLedgerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vendorId?: boolean
    subOrderId?: boolean
    type?: boolean
    amountKobo?: boolean
    description?: boolean
    reference?: boolean
    createdAt?: boolean
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    subOrder?: boolean | WalletLedger$subOrderArgs<ExtArgs>
  }, ExtArgs["result"]["walletLedger"]>

  export type WalletLedgerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vendorId?: boolean
    subOrderId?: boolean
    type?: boolean
    amountKobo?: boolean
    description?: boolean
    reference?: boolean
    createdAt?: boolean
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    subOrder?: boolean | WalletLedger$subOrderArgs<ExtArgs>
  }, ExtArgs["result"]["walletLedger"]>

  export type WalletLedgerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vendorId?: boolean
    subOrderId?: boolean
    type?: boolean
    amountKobo?: boolean
    description?: boolean
    reference?: boolean
    createdAt?: boolean
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    subOrder?: boolean | WalletLedger$subOrderArgs<ExtArgs>
  }, ExtArgs["result"]["walletLedger"]>

  export type WalletLedgerSelectScalar = {
    id?: boolean
    vendorId?: boolean
    subOrderId?: boolean
    type?: boolean
    amountKobo?: boolean
    description?: boolean
    reference?: boolean
    createdAt?: boolean
  }

  export type WalletLedgerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vendorId" | "subOrderId" | "type" | "amountKobo" | "description" | "reference" | "createdAt", ExtArgs["result"]["walletLedger"]>
  export type WalletLedgerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    subOrder?: boolean | WalletLedger$subOrderArgs<ExtArgs>
  }
  export type WalletLedgerIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    subOrder?: boolean | WalletLedger$subOrderArgs<ExtArgs>
  }
  export type WalletLedgerIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vendor?: boolean | VendorDefaultArgs<ExtArgs>
    subOrder?: boolean | WalletLedger$subOrderArgs<ExtArgs>
  }

  export type $WalletLedgerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WalletLedger"
    objects: {
      vendor: Prisma.$VendorPayload<ExtArgs>
      subOrder: Prisma.$SubOrderPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      vendorId: string
      subOrderId: string | null
      type: $Enums.LedgerEntryType
      amountKobo: bigint
      description: string
      reference: string | null
      createdAt: Date
    }, ExtArgs["result"]["walletLedger"]>
    composites: {}
  }

  type WalletLedgerGetPayload<S extends boolean | null | undefined | WalletLedgerDefaultArgs> = $Result.GetResult<Prisma.$WalletLedgerPayload, S>

  type WalletLedgerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WalletLedgerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WalletLedgerCountAggregateInputType | true
    }

  export interface WalletLedgerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WalletLedger'], meta: { name: 'WalletLedger' } }
    /**
     * Find zero or one WalletLedger that matches the filter.
     * @param {WalletLedgerFindUniqueArgs} args - Arguments to find a WalletLedger
     * @example
     * // Get one WalletLedger
     * const walletLedger = await prisma.walletLedger.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WalletLedgerFindUniqueArgs>(args: SelectSubset<T, WalletLedgerFindUniqueArgs<ExtArgs>>): Prisma__WalletLedgerClient<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WalletLedger that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WalletLedgerFindUniqueOrThrowArgs} args - Arguments to find a WalletLedger
     * @example
     * // Get one WalletLedger
     * const walletLedger = await prisma.walletLedger.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WalletLedgerFindUniqueOrThrowArgs>(args: SelectSubset<T, WalletLedgerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WalletLedgerClient<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WalletLedger that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletLedgerFindFirstArgs} args - Arguments to find a WalletLedger
     * @example
     * // Get one WalletLedger
     * const walletLedger = await prisma.walletLedger.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WalletLedgerFindFirstArgs>(args?: SelectSubset<T, WalletLedgerFindFirstArgs<ExtArgs>>): Prisma__WalletLedgerClient<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WalletLedger that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletLedgerFindFirstOrThrowArgs} args - Arguments to find a WalletLedger
     * @example
     * // Get one WalletLedger
     * const walletLedger = await prisma.walletLedger.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WalletLedgerFindFirstOrThrowArgs>(args?: SelectSubset<T, WalletLedgerFindFirstOrThrowArgs<ExtArgs>>): Prisma__WalletLedgerClient<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WalletLedgers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletLedgerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WalletLedgers
     * const walletLedgers = await prisma.walletLedger.findMany()
     * 
     * // Get first 10 WalletLedgers
     * const walletLedgers = await prisma.walletLedger.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const walletLedgerWithIdOnly = await prisma.walletLedger.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WalletLedgerFindManyArgs>(args?: SelectSubset<T, WalletLedgerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WalletLedger.
     * @param {WalletLedgerCreateArgs} args - Arguments to create a WalletLedger.
     * @example
     * // Create one WalletLedger
     * const WalletLedger = await prisma.walletLedger.create({
     *   data: {
     *     // ... data to create a WalletLedger
     *   }
     * })
     * 
     */
    create<T extends WalletLedgerCreateArgs>(args: SelectSubset<T, WalletLedgerCreateArgs<ExtArgs>>): Prisma__WalletLedgerClient<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WalletLedgers.
     * @param {WalletLedgerCreateManyArgs} args - Arguments to create many WalletLedgers.
     * @example
     * // Create many WalletLedgers
     * const walletLedger = await prisma.walletLedger.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WalletLedgerCreateManyArgs>(args?: SelectSubset<T, WalletLedgerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WalletLedgers and returns the data saved in the database.
     * @param {WalletLedgerCreateManyAndReturnArgs} args - Arguments to create many WalletLedgers.
     * @example
     * // Create many WalletLedgers
     * const walletLedger = await prisma.walletLedger.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WalletLedgers and only return the `id`
     * const walletLedgerWithIdOnly = await prisma.walletLedger.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WalletLedgerCreateManyAndReturnArgs>(args?: SelectSubset<T, WalletLedgerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WalletLedger.
     * @param {WalletLedgerDeleteArgs} args - Arguments to delete one WalletLedger.
     * @example
     * // Delete one WalletLedger
     * const WalletLedger = await prisma.walletLedger.delete({
     *   where: {
     *     // ... filter to delete one WalletLedger
     *   }
     * })
     * 
     */
    delete<T extends WalletLedgerDeleteArgs>(args: SelectSubset<T, WalletLedgerDeleteArgs<ExtArgs>>): Prisma__WalletLedgerClient<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WalletLedger.
     * @param {WalletLedgerUpdateArgs} args - Arguments to update one WalletLedger.
     * @example
     * // Update one WalletLedger
     * const walletLedger = await prisma.walletLedger.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WalletLedgerUpdateArgs>(args: SelectSubset<T, WalletLedgerUpdateArgs<ExtArgs>>): Prisma__WalletLedgerClient<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WalletLedgers.
     * @param {WalletLedgerDeleteManyArgs} args - Arguments to filter WalletLedgers to delete.
     * @example
     * // Delete a few WalletLedgers
     * const { count } = await prisma.walletLedger.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WalletLedgerDeleteManyArgs>(args?: SelectSubset<T, WalletLedgerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WalletLedgers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletLedgerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WalletLedgers
     * const walletLedger = await prisma.walletLedger.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WalletLedgerUpdateManyArgs>(args: SelectSubset<T, WalletLedgerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WalletLedgers and returns the data updated in the database.
     * @param {WalletLedgerUpdateManyAndReturnArgs} args - Arguments to update many WalletLedgers.
     * @example
     * // Update many WalletLedgers
     * const walletLedger = await prisma.walletLedger.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WalletLedgers and only return the `id`
     * const walletLedgerWithIdOnly = await prisma.walletLedger.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WalletLedgerUpdateManyAndReturnArgs>(args: SelectSubset<T, WalletLedgerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WalletLedger.
     * @param {WalletLedgerUpsertArgs} args - Arguments to update or create a WalletLedger.
     * @example
     * // Update or create a WalletLedger
     * const walletLedger = await prisma.walletLedger.upsert({
     *   create: {
     *     // ... data to create a WalletLedger
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WalletLedger we want to update
     *   }
     * })
     */
    upsert<T extends WalletLedgerUpsertArgs>(args: SelectSubset<T, WalletLedgerUpsertArgs<ExtArgs>>): Prisma__WalletLedgerClient<$Result.GetResult<Prisma.$WalletLedgerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WalletLedgers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletLedgerCountArgs} args - Arguments to filter WalletLedgers to count.
     * @example
     * // Count the number of WalletLedgers
     * const count = await prisma.walletLedger.count({
     *   where: {
     *     // ... the filter for the WalletLedgers we want to count
     *   }
     * })
    **/
    count<T extends WalletLedgerCountArgs>(
      args?: Subset<T, WalletLedgerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WalletLedgerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WalletLedger.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletLedgerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WalletLedgerAggregateArgs>(args: Subset<T, WalletLedgerAggregateArgs>): Prisma.PrismaPromise<GetWalletLedgerAggregateType<T>>

    /**
     * Group by WalletLedger.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WalletLedgerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WalletLedgerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WalletLedgerGroupByArgs['orderBy'] }
        : { orderBy?: WalletLedgerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WalletLedgerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWalletLedgerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WalletLedger model
   */
  readonly fields: WalletLedgerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WalletLedger.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WalletLedgerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vendor<T extends VendorDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VendorDefaultArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    subOrder<T extends WalletLedger$subOrderArgs<ExtArgs> = {}>(args?: Subset<T, WalletLedger$subOrderArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WalletLedger model
   */
  interface WalletLedgerFieldRefs {
    readonly id: FieldRef<"WalletLedger", 'String'>
    readonly vendorId: FieldRef<"WalletLedger", 'String'>
    readonly subOrderId: FieldRef<"WalletLedger", 'String'>
    readonly type: FieldRef<"WalletLedger", 'LedgerEntryType'>
    readonly amountKobo: FieldRef<"WalletLedger", 'BigInt'>
    readonly description: FieldRef<"WalletLedger", 'String'>
    readonly reference: FieldRef<"WalletLedger", 'String'>
    readonly createdAt: FieldRef<"WalletLedger", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WalletLedger findUnique
   */
  export type WalletLedgerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * Filter, which WalletLedger to fetch.
     */
    where: WalletLedgerWhereUniqueInput
  }

  /**
   * WalletLedger findUniqueOrThrow
   */
  export type WalletLedgerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * Filter, which WalletLedger to fetch.
     */
    where: WalletLedgerWhereUniqueInput
  }

  /**
   * WalletLedger findFirst
   */
  export type WalletLedgerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * Filter, which WalletLedger to fetch.
     */
    where?: WalletLedgerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletLedgers to fetch.
     */
    orderBy?: WalletLedgerOrderByWithRelationInput | WalletLedgerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WalletLedgers.
     */
    cursor?: WalletLedgerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletLedgers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletLedgers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WalletLedgers.
     */
    distinct?: WalletLedgerScalarFieldEnum | WalletLedgerScalarFieldEnum[]
  }

  /**
   * WalletLedger findFirstOrThrow
   */
  export type WalletLedgerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * Filter, which WalletLedger to fetch.
     */
    where?: WalletLedgerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletLedgers to fetch.
     */
    orderBy?: WalletLedgerOrderByWithRelationInput | WalletLedgerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WalletLedgers.
     */
    cursor?: WalletLedgerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletLedgers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletLedgers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WalletLedgers.
     */
    distinct?: WalletLedgerScalarFieldEnum | WalletLedgerScalarFieldEnum[]
  }

  /**
   * WalletLedger findMany
   */
  export type WalletLedgerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * Filter, which WalletLedgers to fetch.
     */
    where?: WalletLedgerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WalletLedgers to fetch.
     */
    orderBy?: WalletLedgerOrderByWithRelationInput | WalletLedgerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WalletLedgers.
     */
    cursor?: WalletLedgerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WalletLedgers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WalletLedgers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WalletLedgers.
     */
    distinct?: WalletLedgerScalarFieldEnum | WalletLedgerScalarFieldEnum[]
  }

  /**
   * WalletLedger create
   */
  export type WalletLedgerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * The data needed to create a WalletLedger.
     */
    data: XOR<WalletLedgerCreateInput, WalletLedgerUncheckedCreateInput>
  }

  /**
   * WalletLedger createMany
   */
  export type WalletLedgerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WalletLedgers.
     */
    data: WalletLedgerCreateManyInput | WalletLedgerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WalletLedger createManyAndReturn
   */
  export type WalletLedgerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * The data used to create many WalletLedgers.
     */
    data: WalletLedgerCreateManyInput | WalletLedgerCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WalletLedger update
   */
  export type WalletLedgerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * The data needed to update a WalletLedger.
     */
    data: XOR<WalletLedgerUpdateInput, WalletLedgerUncheckedUpdateInput>
    /**
     * Choose, which WalletLedger to update.
     */
    where: WalletLedgerWhereUniqueInput
  }

  /**
   * WalletLedger updateMany
   */
  export type WalletLedgerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WalletLedgers.
     */
    data: XOR<WalletLedgerUpdateManyMutationInput, WalletLedgerUncheckedUpdateManyInput>
    /**
     * Filter which WalletLedgers to update
     */
    where?: WalletLedgerWhereInput
    /**
     * Limit how many WalletLedgers to update.
     */
    limit?: number
  }

  /**
   * WalletLedger updateManyAndReturn
   */
  export type WalletLedgerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * The data used to update WalletLedgers.
     */
    data: XOR<WalletLedgerUpdateManyMutationInput, WalletLedgerUncheckedUpdateManyInput>
    /**
     * Filter which WalletLedgers to update
     */
    where?: WalletLedgerWhereInput
    /**
     * Limit how many WalletLedgers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WalletLedger upsert
   */
  export type WalletLedgerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * The filter to search for the WalletLedger to update in case it exists.
     */
    where: WalletLedgerWhereUniqueInput
    /**
     * In case the WalletLedger found by the `where` argument doesn't exist, create a new WalletLedger with this data.
     */
    create: XOR<WalletLedgerCreateInput, WalletLedgerUncheckedCreateInput>
    /**
     * In case the WalletLedger was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WalletLedgerUpdateInput, WalletLedgerUncheckedUpdateInput>
  }

  /**
   * WalletLedger delete
   */
  export type WalletLedgerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
    /**
     * Filter which WalletLedger to delete.
     */
    where: WalletLedgerWhereUniqueInput
  }

  /**
   * WalletLedger deleteMany
   */
  export type WalletLedgerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WalletLedgers to delete
     */
    where?: WalletLedgerWhereInput
    /**
     * Limit how many WalletLedgers to delete.
     */
    limit?: number
  }

  /**
   * WalletLedger.subOrder
   */
  export type WalletLedger$subOrderArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubOrder
     */
    select?: SubOrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SubOrder
     */
    omit?: SubOrderOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubOrderInclude<ExtArgs> | null
    where?: SubOrderWhereInput
  }

  /**
   * WalletLedger without action
   */
  export type WalletLedgerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WalletLedger
     */
    select?: WalletLedgerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WalletLedger
     */
    omit?: WalletLedgerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WalletLedgerInclude<ExtArgs> | null
  }


  /**
   * Model Dispute
   */

  export type AggregateDispute = {
    _count: DisputeCountAggregateOutputType | null
    _min: DisputeMinAggregateOutputType | null
    _max: DisputeMaxAggregateOutputType | null
  }

  export type DisputeMinAggregateOutputType = {
    id: string | null
    subOrderId: string | null
    reason: string | null
    details: string | null
    isResolved: boolean | null
    resolution: string | null
    createdAt: Date | null
    resolvedAt: Date | null
  }

  export type DisputeMaxAggregateOutputType = {
    id: string | null
    subOrderId: string | null
    reason: string | null
    details: string | null
    isResolved: boolean | null
    resolution: string | null
    createdAt: Date | null
    resolvedAt: Date | null
  }

  export type DisputeCountAggregateOutputType = {
    id: number
    subOrderId: number
    reason: number
    details: number
    isResolved: number
    resolution: number
    createdAt: number
    resolvedAt: number
    _all: number
  }


  export type DisputeMinAggregateInputType = {
    id?: true
    subOrderId?: true
    reason?: true
    details?: true
    isResolved?: true
    resolution?: true
    createdAt?: true
    resolvedAt?: true
  }

  export type DisputeMaxAggregateInputType = {
    id?: true
    subOrderId?: true
    reason?: true
    details?: true
    isResolved?: true
    resolution?: true
    createdAt?: true
    resolvedAt?: true
  }

  export type DisputeCountAggregateInputType = {
    id?: true
    subOrderId?: true
    reason?: true
    details?: true
    isResolved?: true
    resolution?: true
    createdAt?: true
    resolvedAt?: true
    _all?: true
  }

  export type DisputeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Dispute to aggregate.
     */
    where?: DisputeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Disputes to fetch.
     */
    orderBy?: DisputeOrderByWithRelationInput | DisputeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DisputeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Disputes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Disputes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Disputes
    **/
    _count?: true | DisputeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DisputeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DisputeMaxAggregateInputType
  }

  export type GetDisputeAggregateType<T extends DisputeAggregateArgs> = {
        [P in keyof T & keyof AggregateDispute]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDispute[P]>
      : GetScalarType<T[P], AggregateDispute[P]>
  }




  export type DisputeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DisputeWhereInput
    orderBy?: DisputeOrderByWithAggregationInput | DisputeOrderByWithAggregationInput[]
    by: DisputeScalarFieldEnum[] | DisputeScalarFieldEnum
    having?: DisputeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DisputeCountAggregateInputType | true
    _min?: DisputeMinAggregateInputType
    _max?: DisputeMaxAggregateInputType
  }

  export type DisputeGroupByOutputType = {
    id: string
    subOrderId: string
    reason: string
    details: string
    isResolved: boolean
    resolution: string | null
    createdAt: Date
    resolvedAt: Date | null
    _count: DisputeCountAggregateOutputType | null
    _min: DisputeMinAggregateOutputType | null
    _max: DisputeMaxAggregateOutputType | null
  }

  type GetDisputeGroupByPayload<T extends DisputeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DisputeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DisputeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DisputeGroupByOutputType[P]>
            : GetScalarType<T[P], DisputeGroupByOutputType[P]>
        }
      >
    >


  export type DisputeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subOrderId?: boolean
    reason?: boolean
    details?: boolean
    isResolved?: boolean
    resolution?: boolean
    createdAt?: boolean
    resolvedAt?: boolean
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dispute"]>

  export type DisputeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subOrderId?: boolean
    reason?: boolean
    details?: boolean
    isResolved?: boolean
    resolution?: boolean
    createdAt?: boolean
    resolvedAt?: boolean
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dispute"]>

  export type DisputeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subOrderId?: boolean
    reason?: boolean
    details?: boolean
    isResolved?: boolean
    resolution?: boolean
    createdAt?: boolean
    resolvedAt?: boolean
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["dispute"]>

  export type DisputeSelectScalar = {
    id?: boolean
    subOrderId?: boolean
    reason?: boolean
    details?: boolean
    isResolved?: boolean
    resolution?: boolean
    createdAt?: boolean
    resolvedAt?: boolean
  }

  export type DisputeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "subOrderId" | "reason" | "details" | "isResolved" | "resolution" | "createdAt" | "resolvedAt", ExtArgs["result"]["dispute"]>
  export type DisputeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
  }
  export type DisputeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
  }
  export type DisputeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subOrder?: boolean | SubOrderDefaultArgs<ExtArgs>
  }

  export type $DisputePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Dispute"
    objects: {
      subOrder: Prisma.$SubOrderPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      subOrderId: string
      reason: string
      details: string
      isResolved: boolean
      resolution: string | null
      createdAt: Date
      resolvedAt: Date | null
    }, ExtArgs["result"]["dispute"]>
    composites: {}
  }

  type DisputeGetPayload<S extends boolean | null | undefined | DisputeDefaultArgs> = $Result.GetResult<Prisma.$DisputePayload, S>

  type DisputeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DisputeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DisputeCountAggregateInputType | true
    }

  export interface DisputeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Dispute'], meta: { name: 'Dispute' } }
    /**
     * Find zero or one Dispute that matches the filter.
     * @param {DisputeFindUniqueArgs} args - Arguments to find a Dispute
     * @example
     * // Get one Dispute
     * const dispute = await prisma.dispute.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DisputeFindUniqueArgs>(args: SelectSubset<T, DisputeFindUniqueArgs<ExtArgs>>): Prisma__DisputeClient<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Dispute that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DisputeFindUniqueOrThrowArgs} args - Arguments to find a Dispute
     * @example
     * // Get one Dispute
     * const dispute = await prisma.dispute.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DisputeFindUniqueOrThrowArgs>(args: SelectSubset<T, DisputeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DisputeClient<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Dispute that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisputeFindFirstArgs} args - Arguments to find a Dispute
     * @example
     * // Get one Dispute
     * const dispute = await prisma.dispute.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DisputeFindFirstArgs>(args?: SelectSubset<T, DisputeFindFirstArgs<ExtArgs>>): Prisma__DisputeClient<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Dispute that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisputeFindFirstOrThrowArgs} args - Arguments to find a Dispute
     * @example
     * // Get one Dispute
     * const dispute = await prisma.dispute.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DisputeFindFirstOrThrowArgs>(args?: SelectSubset<T, DisputeFindFirstOrThrowArgs<ExtArgs>>): Prisma__DisputeClient<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Disputes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisputeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Disputes
     * const disputes = await prisma.dispute.findMany()
     * 
     * // Get first 10 Disputes
     * const disputes = await prisma.dispute.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const disputeWithIdOnly = await prisma.dispute.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DisputeFindManyArgs>(args?: SelectSubset<T, DisputeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Dispute.
     * @param {DisputeCreateArgs} args - Arguments to create a Dispute.
     * @example
     * // Create one Dispute
     * const Dispute = await prisma.dispute.create({
     *   data: {
     *     // ... data to create a Dispute
     *   }
     * })
     * 
     */
    create<T extends DisputeCreateArgs>(args: SelectSubset<T, DisputeCreateArgs<ExtArgs>>): Prisma__DisputeClient<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Disputes.
     * @param {DisputeCreateManyArgs} args - Arguments to create many Disputes.
     * @example
     * // Create many Disputes
     * const dispute = await prisma.dispute.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DisputeCreateManyArgs>(args?: SelectSubset<T, DisputeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Disputes and returns the data saved in the database.
     * @param {DisputeCreateManyAndReturnArgs} args - Arguments to create many Disputes.
     * @example
     * // Create many Disputes
     * const dispute = await prisma.dispute.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Disputes and only return the `id`
     * const disputeWithIdOnly = await prisma.dispute.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DisputeCreateManyAndReturnArgs>(args?: SelectSubset<T, DisputeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Dispute.
     * @param {DisputeDeleteArgs} args - Arguments to delete one Dispute.
     * @example
     * // Delete one Dispute
     * const Dispute = await prisma.dispute.delete({
     *   where: {
     *     // ... filter to delete one Dispute
     *   }
     * })
     * 
     */
    delete<T extends DisputeDeleteArgs>(args: SelectSubset<T, DisputeDeleteArgs<ExtArgs>>): Prisma__DisputeClient<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Dispute.
     * @param {DisputeUpdateArgs} args - Arguments to update one Dispute.
     * @example
     * // Update one Dispute
     * const dispute = await prisma.dispute.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DisputeUpdateArgs>(args: SelectSubset<T, DisputeUpdateArgs<ExtArgs>>): Prisma__DisputeClient<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Disputes.
     * @param {DisputeDeleteManyArgs} args - Arguments to filter Disputes to delete.
     * @example
     * // Delete a few Disputes
     * const { count } = await prisma.dispute.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DisputeDeleteManyArgs>(args?: SelectSubset<T, DisputeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Disputes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisputeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Disputes
     * const dispute = await prisma.dispute.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DisputeUpdateManyArgs>(args: SelectSubset<T, DisputeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Disputes and returns the data updated in the database.
     * @param {DisputeUpdateManyAndReturnArgs} args - Arguments to update many Disputes.
     * @example
     * // Update many Disputes
     * const dispute = await prisma.dispute.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Disputes and only return the `id`
     * const disputeWithIdOnly = await prisma.dispute.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DisputeUpdateManyAndReturnArgs>(args: SelectSubset<T, DisputeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Dispute.
     * @param {DisputeUpsertArgs} args - Arguments to update or create a Dispute.
     * @example
     * // Update or create a Dispute
     * const dispute = await prisma.dispute.upsert({
     *   create: {
     *     // ... data to create a Dispute
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Dispute we want to update
     *   }
     * })
     */
    upsert<T extends DisputeUpsertArgs>(args: SelectSubset<T, DisputeUpsertArgs<ExtArgs>>): Prisma__DisputeClient<$Result.GetResult<Prisma.$DisputePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Disputes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisputeCountArgs} args - Arguments to filter Disputes to count.
     * @example
     * // Count the number of Disputes
     * const count = await prisma.dispute.count({
     *   where: {
     *     // ... the filter for the Disputes we want to count
     *   }
     * })
    **/
    count<T extends DisputeCountArgs>(
      args?: Subset<T, DisputeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DisputeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Dispute.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisputeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DisputeAggregateArgs>(args: Subset<T, DisputeAggregateArgs>): Prisma.PrismaPromise<GetDisputeAggregateType<T>>

    /**
     * Group by Dispute.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DisputeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DisputeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DisputeGroupByArgs['orderBy'] }
        : { orderBy?: DisputeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DisputeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDisputeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Dispute model
   */
  readonly fields: DisputeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Dispute.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DisputeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    subOrder<T extends SubOrderDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SubOrderDefaultArgs<ExtArgs>>): Prisma__SubOrderClient<$Result.GetResult<Prisma.$SubOrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Dispute model
   */
  interface DisputeFieldRefs {
    readonly id: FieldRef<"Dispute", 'String'>
    readonly subOrderId: FieldRef<"Dispute", 'String'>
    readonly reason: FieldRef<"Dispute", 'String'>
    readonly details: FieldRef<"Dispute", 'String'>
    readonly isResolved: FieldRef<"Dispute", 'Boolean'>
    readonly resolution: FieldRef<"Dispute", 'String'>
    readonly createdAt: FieldRef<"Dispute", 'DateTime'>
    readonly resolvedAt: FieldRef<"Dispute", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Dispute findUnique
   */
  export type DisputeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * Filter, which Dispute to fetch.
     */
    where: DisputeWhereUniqueInput
  }

  /**
   * Dispute findUniqueOrThrow
   */
  export type DisputeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * Filter, which Dispute to fetch.
     */
    where: DisputeWhereUniqueInput
  }

  /**
   * Dispute findFirst
   */
  export type DisputeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * Filter, which Dispute to fetch.
     */
    where?: DisputeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Disputes to fetch.
     */
    orderBy?: DisputeOrderByWithRelationInput | DisputeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Disputes.
     */
    cursor?: DisputeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Disputes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Disputes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Disputes.
     */
    distinct?: DisputeScalarFieldEnum | DisputeScalarFieldEnum[]
  }

  /**
   * Dispute findFirstOrThrow
   */
  export type DisputeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * Filter, which Dispute to fetch.
     */
    where?: DisputeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Disputes to fetch.
     */
    orderBy?: DisputeOrderByWithRelationInput | DisputeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Disputes.
     */
    cursor?: DisputeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Disputes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Disputes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Disputes.
     */
    distinct?: DisputeScalarFieldEnum | DisputeScalarFieldEnum[]
  }

  /**
   * Dispute findMany
   */
  export type DisputeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * Filter, which Disputes to fetch.
     */
    where?: DisputeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Disputes to fetch.
     */
    orderBy?: DisputeOrderByWithRelationInput | DisputeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Disputes.
     */
    cursor?: DisputeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Disputes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Disputes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Disputes.
     */
    distinct?: DisputeScalarFieldEnum | DisputeScalarFieldEnum[]
  }

  /**
   * Dispute create
   */
  export type DisputeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * The data needed to create a Dispute.
     */
    data: XOR<DisputeCreateInput, DisputeUncheckedCreateInput>
  }

  /**
   * Dispute createMany
   */
  export type DisputeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Disputes.
     */
    data: DisputeCreateManyInput | DisputeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Dispute createManyAndReturn
   */
  export type DisputeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * The data used to create many Disputes.
     */
    data: DisputeCreateManyInput | DisputeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Dispute update
   */
  export type DisputeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * The data needed to update a Dispute.
     */
    data: XOR<DisputeUpdateInput, DisputeUncheckedUpdateInput>
    /**
     * Choose, which Dispute to update.
     */
    where: DisputeWhereUniqueInput
  }

  /**
   * Dispute updateMany
   */
  export type DisputeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Disputes.
     */
    data: XOR<DisputeUpdateManyMutationInput, DisputeUncheckedUpdateManyInput>
    /**
     * Filter which Disputes to update
     */
    where?: DisputeWhereInput
    /**
     * Limit how many Disputes to update.
     */
    limit?: number
  }

  /**
   * Dispute updateManyAndReturn
   */
  export type DisputeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * The data used to update Disputes.
     */
    data: XOR<DisputeUpdateManyMutationInput, DisputeUncheckedUpdateManyInput>
    /**
     * Filter which Disputes to update
     */
    where?: DisputeWhereInput
    /**
     * Limit how many Disputes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Dispute upsert
   */
  export type DisputeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * The filter to search for the Dispute to update in case it exists.
     */
    where: DisputeWhereUniqueInput
    /**
     * In case the Dispute found by the `where` argument doesn't exist, create a new Dispute with this data.
     */
    create: XOR<DisputeCreateInput, DisputeUncheckedCreateInput>
    /**
     * In case the Dispute was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DisputeUpdateInput, DisputeUncheckedUpdateInput>
  }

  /**
   * Dispute delete
   */
  export type DisputeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
    /**
     * Filter which Dispute to delete.
     */
    where: DisputeWhereUniqueInput
  }

  /**
   * Dispute deleteMany
   */
  export type DisputeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Disputes to delete
     */
    where?: DisputeWhereInput
    /**
     * Limit how many Disputes to delete.
     */
    limit?: number
  }

  /**
   * Dispute without action
   */
  export type DisputeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Dispute
     */
    select?: DisputeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Dispute
     */
    omit?: DisputeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DisputeInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    fullName: 'fullName',
    phone: 'phone',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VendorScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    storeName: 'storeName',
    slug: 'slug',
    tagline: 'tagline',
    bio: 'bio',
    city: 'city',
    state: 'state',
    logoUrl: 'logoUrl',
    isVerified: 'isVerified',
    commissionRateBps: 'commissionRateBps',
    bankName: 'bankName',
    bankCode: 'bankCode',
    accountNumber: 'accountNumber',
    accountName: 'accountName',
    paystackRecipient: 'paystackRecipient',
    availableBalanceKobo: 'availableBalanceKobo',
    pendingEscrowKobo: 'pendingEscrowKobo',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type VendorScalarFieldEnum = (typeof VendorScalarFieldEnum)[keyof typeof VendorScalarFieldEnum]


  export const ListingScalarFieldEnum: {
    id: 'id',
    vendorId: 'vendorId',
    type: 'type',
    title: 'title',
    slug: 'slug',
    description: 'description',
    category: 'category',
    priceKobo: 'priceKobo',
    currency: 'currency',
    stock: 'stock',
    durationMinutes: 'durationMinutes',
    locationLabel: 'locationLabel',
    images: 'images',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ListingScalarFieldEnum = (typeof ListingScalarFieldEnum)[keyof typeof ListingScalarFieldEnum]


  export const OrderScalarFieldEnum: {
    id: 'id',
    orderNumber: 'orderNumber',
    buyerId: 'buyerId',
    customerName: 'customerName',
    customerEmail: 'customerEmail',
    customerPhone: 'customerPhone',
    deliveryAddress: 'deliveryAddress',
    deliveryCity: 'deliveryCity',
    deliveryState: 'deliveryState',
    totalAmountKobo: 'totalAmountKobo',
    currency: 'currency',
    paystackRef: 'paystackRef',
    paystackAccess: 'paystackAccess',
    isPaid: 'isPaid',
    paidAt: 'paidAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum]


  export const SubOrderScalarFieldEnum: {
    id: 'id',
    orderId: 'orderId',
    vendorId: 'vendorId',
    subtotalKobo: 'subtotalKobo',
    deliveryFeeKobo: 'deliveryFeeKobo',
    platformFeeKobo: 'platformFeeKobo',
    vendorPayoutKobo: 'vendorPayoutKobo',
    status: 'status',
    escrowStatus: 'escrowStatus',
    bookingSlot: 'bookingSlot',
    bookingNotes: 'bookingNotes',
    deliveredAt: 'deliveredAt',
    confirmedAt: 'confirmedAt',
    releasedAt: 'releasedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SubOrderScalarFieldEnum = (typeof SubOrderScalarFieldEnum)[keyof typeof SubOrderScalarFieldEnum]


  export const OrderItemScalarFieldEnum: {
    id: 'id',
    subOrderId: 'subOrderId',
    listingId: 'listingId',
    titleSnapshot: 'titleSnapshot',
    unitPriceKobo: 'unitPriceKobo',
    quantity: 'quantity',
    fulfillment: 'fulfillment'
  };

  export type OrderItemScalarFieldEnum = (typeof OrderItemScalarFieldEnum)[keyof typeof OrderItemScalarFieldEnum]


  export const WalletLedgerScalarFieldEnum: {
    id: 'id',
    vendorId: 'vendorId',
    subOrderId: 'subOrderId',
    type: 'type',
    amountKobo: 'amountKobo',
    description: 'description',
    reference: 'reference',
    createdAt: 'createdAt'
  };

  export type WalletLedgerScalarFieldEnum = (typeof WalletLedgerScalarFieldEnum)[keyof typeof WalletLedgerScalarFieldEnum]


  export const DisputeScalarFieldEnum: {
    id: 'id',
    subOrderId: 'subOrderId',
    reason: 'reason',
    details: 'details',
    isResolved: 'isResolved',
    resolution: 'resolution',
    createdAt: 'createdAt',
    resolvedAt: 'resolvedAt'
  };

  export type DisputeScalarFieldEnum = (typeof DisputeScalarFieldEnum)[keyof typeof DisputeScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'ListingType'
   */
  export type EnumListingTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ListingType'>
    


  /**
   * Reference to a field of type 'ListingType[]'
   */
  export type ListEnumListingTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ListingType[]'>
    


  /**
   * Reference to a field of type 'OrderStatus'
   */
  export type EnumOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderStatus'>
    


  /**
   * Reference to a field of type 'OrderStatus[]'
   */
  export type ListEnumOrderStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OrderStatus[]'>
    


  /**
   * Reference to a field of type 'EscrowStatus'
   */
  export type EnumEscrowStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EscrowStatus'>
    


  /**
   * Reference to a field of type 'EscrowStatus[]'
   */
  export type ListEnumEscrowStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EscrowStatus[]'>
    


  /**
   * Reference to a field of type 'FulfillmentType'
   */
  export type EnumFulfillmentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FulfillmentType'>
    


  /**
   * Reference to a field of type 'FulfillmentType[]'
   */
  export type ListEnumFulfillmentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FulfillmentType[]'>
    


  /**
   * Reference to a field of type 'LedgerEntryType'
   */
  export type EnumLedgerEntryTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LedgerEntryType'>
    


  /**
   * Reference to a field of type 'LedgerEntryType[]'
   */
  export type ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LedgerEntryType[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    fullName?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    vendorProfile?: XOR<VendorNullableScalarRelationFilter, VendorWhereInput> | null
    orders?: OrderListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    vendorProfile?: VendorOrderByWithRelationInput
    orders?: OrderOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    fullName?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    vendorProfile?: XOR<VendorNullableScalarRelationFilter, VendorWhereInput> | null
    orders?: OrderListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    fullName?: StringWithAggregatesFilter<"User"> | string
    phone?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type VendorWhereInput = {
    AND?: VendorWhereInput | VendorWhereInput[]
    OR?: VendorWhereInput[]
    NOT?: VendorWhereInput | VendorWhereInput[]
    id?: StringFilter<"Vendor"> | string
    userId?: StringFilter<"Vendor"> | string
    storeName?: StringFilter<"Vendor"> | string
    slug?: StringFilter<"Vendor"> | string
    tagline?: StringNullableFilter<"Vendor"> | string | null
    bio?: StringNullableFilter<"Vendor"> | string | null
    city?: StringNullableFilter<"Vendor"> | string | null
    state?: StringNullableFilter<"Vendor"> | string | null
    logoUrl?: StringNullableFilter<"Vendor"> | string | null
    isVerified?: BoolFilter<"Vendor"> | boolean
    commissionRateBps?: IntFilter<"Vendor"> | number
    bankName?: StringNullableFilter<"Vendor"> | string | null
    bankCode?: StringNullableFilter<"Vendor"> | string | null
    accountNumber?: StringNullableFilter<"Vendor"> | string | null
    accountName?: StringNullableFilter<"Vendor"> | string | null
    paystackRecipient?: StringNullableFilter<"Vendor"> | string | null
    availableBalanceKobo?: BigIntFilter<"Vendor"> | bigint | number
    pendingEscrowKobo?: BigIntFilter<"Vendor"> | bigint | number
    createdAt?: DateTimeFilter<"Vendor"> | Date | string
    updatedAt?: DateTimeFilter<"Vendor"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    listings?: ListingListRelationFilter
    subOrders?: SubOrderListRelationFilter
    ledgerEntries?: WalletLedgerListRelationFilter
  }

  export type VendorOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    storeName?: SortOrder
    slug?: SortOrder
    tagline?: SortOrderInput | SortOrder
    bio?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    state?: SortOrderInput | SortOrder
    logoUrl?: SortOrderInput | SortOrder
    isVerified?: SortOrder
    commissionRateBps?: SortOrder
    bankName?: SortOrderInput | SortOrder
    bankCode?: SortOrderInput | SortOrder
    accountNumber?: SortOrderInput | SortOrder
    accountName?: SortOrderInput | SortOrder
    paystackRecipient?: SortOrderInput | SortOrder
    availableBalanceKobo?: SortOrder
    pendingEscrowKobo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    listings?: ListingOrderByRelationAggregateInput
    subOrders?: SubOrderOrderByRelationAggregateInput
    ledgerEntries?: WalletLedgerOrderByRelationAggregateInput
  }

  export type VendorWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId?: string
    slug?: string
    AND?: VendorWhereInput | VendorWhereInput[]
    OR?: VendorWhereInput[]
    NOT?: VendorWhereInput | VendorWhereInput[]
    storeName?: StringFilter<"Vendor"> | string
    tagline?: StringNullableFilter<"Vendor"> | string | null
    bio?: StringNullableFilter<"Vendor"> | string | null
    city?: StringNullableFilter<"Vendor"> | string | null
    state?: StringNullableFilter<"Vendor"> | string | null
    logoUrl?: StringNullableFilter<"Vendor"> | string | null
    isVerified?: BoolFilter<"Vendor"> | boolean
    commissionRateBps?: IntFilter<"Vendor"> | number
    bankName?: StringNullableFilter<"Vendor"> | string | null
    bankCode?: StringNullableFilter<"Vendor"> | string | null
    accountNumber?: StringNullableFilter<"Vendor"> | string | null
    accountName?: StringNullableFilter<"Vendor"> | string | null
    paystackRecipient?: StringNullableFilter<"Vendor"> | string | null
    availableBalanceKobo?: BigIntFilter<"Vendor"> | bigint | number
    pendingEscrowKobo?: BigIntFilter<"Vendor"> | bigint | number
    createdAt?: DateTimeFilter<"Vendor"> | Date | string
    updatedAt?: DateTimeFilter<"Vendor"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    listings?: ListingListRelationFilter
    subOrders?: SubOrderListRelationFilter
    ledgerEntries?: WalletLedgerListRelationFilter
  }, "id" | "userId" | "slug">

  export type VendorOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    storeName?: SortOrder
    slug?: SortOrder
    tagline?: SortOrderInput | SortOrder
    bio?: SortOrderInput | SortOrder
    city?: SortOrderInput | SortOrder
    state?: SortOrderInput | SortOrder
    logoUrl?: SortOrderInput | SortOrder
    isVerified?: SortOrder
    commissionRateBps?: SortOrder
    bankName?: SortOrderInput | SortOrder
    bankCode?: SortOrderInput | SortOrder
    accountNumber?: SortOrderInput | SortOrder
    accountName?: SortOrderInput | SortOrder
    paystackRecipient?: SortOrderInput | SortOrder
    availableBalanceKobo?: SortOrder
    pendingEscrowKobo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: VendorCountOrderByAggregateInput
    _avg?: VendorAvgOrderByAggregateInput
    _max?: VendorMaxOrderByAggregateInput
    _min?: VendorMinOrderByAggregateInput
    _sum?: VendorSumOrderByAggregateInput
  }

  export type VendorScalarWhereWithAggregatesInput = {
    AND?: VendorScalarWhereWithAggregatesInput | VendorScalarWhereWithAggregatesInput[]
    OR?: VendorScalarWhereWithAggregatesInput[]
    NOT?: VendorScalarWhereWithAggregatesInput | VendorScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Vendor"> | string
    userId?: StringWithAggregatesFilter<"Vendor"> | string
    storeName?: StringWithAggregatesFilter<"Vendor"> | string
    slug?: StringWithAggregatesFilter<"Vendor"> | string
    tagline?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    bio?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    city?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    state?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    logoUrl?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    isVerified?: BoolWithAggregatesFilter<"Vendor"> | boolean
    commissionRateBps?: IntWithAggregatesFilter<"Vendor"> | number
    bankName?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    bankCode?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    accountNumber?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    accountName?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    paystackRecipient?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    availableBalanceKobo?: BigIntWithAggregatesFilter<"Vendor"> | bigint | number
    pendingEscrowKobo?: BigIntWithAggregatesFilter<"Vendor"> | bigint | number
    createdAt?: DateTimeWithAggregatesFilter<"Vendor"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Vendor"> | Date | string
  }

  export type ListingWhereInput = {
    AND?: ListingWhereInput | ListingWhereInput[]
    OR?: ListingWhereInput[]
    NOT?: ListingWhereInput | ListingWhereInput[]
    id?: StringFilter<"Listing"> | string
    vendorId?: StringFilter<"Listing"> | string
    type?: EnumListingTypeFilter<"Listing"> | $Enums.ListingType
    title?: StringFilter<"Listing"> | string
    slug?: StringFilter<"Listing"> | string
    description?: StringFilter<"Listing"> | string
    category?: StringFilter<"Listing"> | string
    priceKobo?: BigIntFilter<"Listing"> | bigint | number
    currency?: StringFilter<"Listing"> | string
    stock?: IntNullableFilter<"Listing"> | number | null
    durationMinutes?: IntNullableFilter<"Listing"> | number | null
    locationLabel?: StringNullableFilter<"Listing"> | string | null
    images?: StringNullableListFilter<"Listing">
    isActive?: BoolFilter<"Listing"> | boolean
    createdAt?: DateTimeFilter<"Listing"> | Date | string
    updatedAt?: DateTimeFilter<"Listing"> | Date | string
    vendor?: XOR<VendorScalarRelationFilter, VendorWhereInput>
    orderItems?: OrderItemListRelationFilter
  }

  export type ListingOrderByWithRelationInput = {
    id?: SortOrder
    vendorId?: SortOrder
    type?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    category?: SortOrder
    priceKobo?: SortOrder
    currency?: SortOrder
    stock?: SortOrderInput | SortOrder
    durationMinutes?: SortOrderInput | SortOrder
    locationLabel?: SortOrderInput | SortOrder
    images?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    vendor?: VendorOrderByWithRelationInput
    orderItems?: OrderItemOrderByRelationAggregateInput
  }

  export type ListingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    vendorId_slug?: ListingVendorIdSlugCompoundUniqueInput
    AND?: ListingWhereInput | ListingWhereInput[]
    OR?: ListingWhereInput[]
    NOT?: ListingWhereInput | ListingWhereInput[]
    vendorId?: StringFilter<"Listing"> | string
    type?: EnumListingTypeFilter<"Listing"> | $Enums.ListingType
    title?: StringFilter<"Listing"> | string
    slug?: StringFilter<"Listing"> | string
    description?: StringFilter<"Listing"> | string
    category?: StringFilter<"Listing"> | string
    priceKobo?: BigIntFilter<"Listing"> | bigint | number
    currency?: StringFilter<"Listing"> | string
    stock?: IntNullableFilter<"Listing"> | number | null
    durationMinutes?: IntNullableFilter<"Listing"> | number | null
    locationLabel?: StringNullableFilter<"Listing"> | string | null
    images?: StringNullableListFilter<"Listing">
    isActive?: BoolFilter<"Listing"> | boolean
    createdAt?: DateTimeFilter<"Listing"> | Date | string
    updatedAt?: DateTimeFilter<"Listing"> | Date | string
    vendor?: XOR<VendorScalarRelationFilter, VendorWhereInput>
    orderItems?: OrderItemListRelationFilter
  }, "id" | "vendorId_slug">

  export type ListingOrderByWithAggregationInput = {
    id?: SortOrder
    vendorId?: SortOrder
    type?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    category?: SortOrder
    priceKobo?: SortOrder
    currency?: SortOrder
    stock?: SortOrderInput | SortOrder
    durationMinutes?: SortOrderInput | SortOrder
    locationLabel?: SortOrderInput | SortOrder
    images?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ListingCountOrderByAggregateInput
    _avg?: ListingAvgOrderByAggregateInput
    _max?: ListingMaxOrderByAggregateInput
    _min?: ListingMinOrderByAggregateInput
    _sum?: ListingSumOrderByAggregateInput
  }

  export type ListingScalarWhereWithAggregatesInput = {
    AND?: ListingScalarWhereWithAggregatesInput | ListingScalarWhereWithAggregatesInput[]
    OR?: ListingScalarWhereWithAggregatesInput[]
    NOT?: ListingScalarWhereWithAggregatesInput | ListingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Listing"> | string
    vendorId?: StringWithAggregatesFilter<"Listing"> | string
    type?: EnumListingTypeWithAggregatesFilter<"Listing"> | $Enums.ListingType
    title?: StringWithAggregatesFilter<"Listing"> | string
    slug?: StringWithAggregatesFilter<"Listing"> | string
    description?: StringWithAggregatesFilter<"Listing"> | string
    category?: StringWithAggregatesFilter<"Listing"> | string
    priceKobo?: BigIntWithAggregatesFilter<"Listing"> | bigint | number
    currency?: StringWithAggregatesFilter<"Listing"> | string
    stock?: IntNullableWithAggregatesFilter<"Listing"> | number | null
    durationMinutes?: IntNullableWithAggregatesFilter<"Listing"> | number | null
    locationLabel?: StringNullableWithAggregatesFilter<"Listing"> | string | null
    images?: StringNullableListFilter<"Listing">
    isActive?: BoolWithAggregatesFilter<"Listing"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Listing"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Listing"> | Date | string
  }

  export type OrderWhereInput = {
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    id?: StringFilter<"Order"> | string
    orderNumber?: StringFilter<"Order"> | string
    buyerId?: StringFilter<"Order"> | string
    customerName?: StringNullableFilter<"Order"> | string | null
    customerEmail?: StringFilter<"Order"> | string
    customerPhone?: StringNullableFilter<"Order"> | string | null
    deliveryAddress?: StringNullableFilter<"Order"> | string | null
    deliveryCity?: StringNullableFilter<"Order"> | string | null
    deliveryState?: StringNullableFilter<"Order"> | string | null
    totalAmountKobo?: BigIntFilter<"Order"> | bigint | number
    currency?: StringFilter<"Order"> | string
    paystackRef?: StringFilter<"Order"> | string
    paystackAccess?: StringNullableFilter<"Order"> | string | null
    isPaid?: BoolFilter<"Order"> | boolean
    paidAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    buyer?: XOR<UserScalarRelationFilter, UserWhereInput>
    subOrders?: SubOrderListRelationFilter
  }

  export type OrderOrderByWithRelationInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    buyerId?: SortOrder
    customerName?: SortOrderInput | SortOrder
    customerEmail?: SortOrder
    customerPhone?: SortOrderInput | SortOrder
    deliveryAddress?: SortOrderInput | SortOrder
    deliveryCity?: SortOrderInput | SortOrder
    deliveryState?: SortOrderInput | SortOrder
    totalAmountKobo?: SortOrder
    currency?: SortOrder
    paystackRef?: SortOrder
    paystackAccess?: SortOrderInput | SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    buyer?: UserOrderByWithRelationInput
    subOrders?: SubOrderOrderByRelationAggregateInput
  }

  export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    orderNumber?: string
    paystackRef?: string
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    buyerId?: StringFilter<"Order"> | string
    customerName?: StringNullableFilter<"Order"> | string | null
    customerEmail?: StringFilter<"Order"> | string
    customerPhone?: StringNullableFilter<"Order"> | string | null
    deliveryAddress?: StringNullableFilter<"Order"> | string | null
    deliveryCity?: StringNullableFilter<"Order"> | string | null
    deliveryState?: StringNullableFilter<"Order"> | string | null
    totalAmountKobo?: BigIntFilter<"Order"> | bigint | number
    currency?: StringFilter<"Order"> | string
    paystackAccess?: StringNullableFilter<"Order"> | string | null
    isPaid?: BoolFilter<"Order"> | boolean
    paidAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
    buyer?: XOR<UserScalarRelationFilter, UserWhereInput>
    subOrders?: SubOrderListRelationFilter
  }, "id" | "orderNumber" | "paystackRef">

  export type OrderOrderByWithAggregationInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    buyerId?: SortOrder
    customerName?: SortOrderInput | SortOrder
    customerEmail?: SortOrder
    customerPhone?: SortOrderInput | SortOrder
    deliveryAddress?: SortOrderInput | SortOrder
    deliveryCity?: SortOrderInput | SortOrder
    deliveryState?: SortOrderInput | SortOrder
    totalAmountKobo?: SortOrder
    currency?: SortOrder
    paystackRef?: SortOrder
    paystackAccess?: SortOrderInput | SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OrderCountOrderByAggregateInput
    _avg?: OrderAvgOrderByAggregateInput
    _max?: OrderMaxOrderByAggregateInput
    _min?: OrderMinOrderByAggregateInput
    _sum?: OrderSumOrderByAggregateInput
  }

  export type OrderScalarWhereWithAggregatesInput = {
    AND?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    OR?: OrderScalarWhereWithAggregatesInput[]
    NOT?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Order"> | string
    orderNumber?: StringWithAggregatesFilter<"Order"> | string
    buyerId?: StringWithAggregatesFilter<"Order"> | string
    customerName?: StringNullableWithAggregatesFilter<"Order"> | string | null
    customerEmail?: StringWithAggregatesFilter<"Order"> | string
    customerPhone?: StringNullableWithAggregatesFilter<"Order"> | string | null
    deliveryAddress?: StringNullableWithAggregatesFilter<"Order"> | string | null
    deliveryCity?: StringNullableWithAggregatesFilter<"Order"> | string | null
    deliveryState?: StringNullableWithAggregatesFilter<"Order"> | string | null
    totalAmountKobo?: BigIntWithAggregatesFilter<"Order"> | bigint | number
    currency?: StringWithAggregatesFilter<"Order"> | string
    paystackRef?: StringWithAggregatesFilter<"Order"> | string
    paystackAccess?: StringNullableWithAggregatesFilter<"Order"> | string | null
    isPaid?: BoolWithAggregatesFilter<"Order"> | boolean
    paidAt?: DateTimeNullableWithAggregatesFilter<"Order"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
  }

  export type SubOrderWhereInput = {
    AND?: SubOrderWhereInput | SubOrderWhereInput[]
    OR?: SubOrderWhereInput[]
    NOT?: SubOrderWhereInput | SubOrderWhereInput[]
    id?: StringFilter<"SubOrder"> | string
    orderId?: StringFilter<"SubOrder"> | string
    vendorId?: StringFilter<"SubOrder"> | string
    subtotalKobo?: BigIntFilter<"SubOrder"> | bigint | number
    deliveryFeeKobo?: BigIntFilter<"SubOrder"> | bigint | number
    platformFeeKobo?: BigIntFilter<"SubOrder"> | bigint | number
    vendorPayoutKobo?: BigIntFilter<"SubOrder"> | bigint | number
    status?: EnumOrderStatusFilter<"SubOrder"> | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFilter<"SubOrder"> | $Enums.EscrowStatus
    bookingSlot?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    bookingNotes?: StringNullableFilter<"SubOrder"> | string | null
    deliveredAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    confirmedAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    releasedAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    createdAt?: DateTimeFilter<"SubOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SubOrder"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
    vendor?: XOR<VendorScalarRelationFilter, VendorWhereInput>
    items?: OrderItemListRelationFilter
    disputes?: DisputeListRelationFilter
    ledgerEntries?: WalletLedgerListRelationFilter
  }

  export type SubOrderOrderByWithRelationInput = {
    id?: SortOrder
    orderId?: SortOrder
    vendorId?: SortOrder
    subtotalKobo?: SortOrder
    deliveryFeeKobo?: SortOrder
    platformFeeKobo?: SortOrder
    vendorPayoutKobo?: SortOrder
    status?: SortOrder
    escrowStatus?: SortOrder
    bookingSlot?: SortOrderInput | SortOrder
    bookingNotes?: SortOrderInput | SortOrder
    deliveredAt?: SortOrderInput | SortOrder
    confirmedAt?: SortOrderInput | SortOrder
    releasedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    order?: OrderOrderByWithRelationInput
    vendor?: VendorOrderByWithRelationInput
    items?: OrderItemOrderByRelationAggregateInput
    disputes?: DisputeOrderByRelationAggregateInput
    ledgerEntries?: WalletLedgerOrderByRelationAggregateInput
  }

  export type SubOrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SubOrderWhereInput | SubOrderWhereInput[]
    OR?: SubOrderWhereInput[]
    NOT?: SubOrderWhereInput | SubOrderWhereInput[]
    orderId?: StringFilter<"SubOrder"> | string
    vendorId?: StringFilter<"SubOrder"> | string
    subtotalKobo?: BigIntFilter<"SubOrder"> | bigint | number
    deliveryFeeKobo?: BigIntFilter<"SubOrder"> | bigint | number
    platformFeeKobo?: BigIntFilter<"SubOrder"> | bigint | number
    vendorPayoutKobo?: BigIntFilter<"SubOrder"> | bigint | number
    status?: EnumOrderStatusFilter<"SubOrder"> | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFilter<"SubOrder"> | $Enums.EscrowStatus
    bookingSlot?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    bookingNotes?: StringNullableFilter<"SubOrder"> | string | null
    deliveredAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    confirmedAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    releasedAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    createdAt?: DateTimeFilter<"SubOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SubOrder"> | Date | string
    order?: XOR<OrderScalarRelationFilter, OrderWhereInput>
    vendor?: XOR<VendorScalarRelationFilter, VendorWhereInput>
    items?: OrderItemListRelationFilter
    disputes?: DisputeListRelationFilter
    ledgerEntries?: WalletLedgerListRelationFilter
  }, "id">

  export type SubOrderOrderByWithAggregationInput = {
    id?: SortOrder
    orderId?: SortOrder
    vendorId?: SortOrder
    subtotalKobo?: SortOrder
    deliveryFeeKobo?: SortOrder
    platformFeeKobo?: SortOrder
    vendorPayoutKobo?: SortOrder
    status?: SortOrder
    escrowStatus?: SortOrder
    bookingSlot?: SortOrderInput | SortOrder
    bookingNotes?: SortOrderInput | SortOrder
    deliveredAt?: SortOrderInput | SortOrder
    confirmedAt?: SortOrderInput | SortOrder
    releasedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SubOrderCountOrderByAggregateInput
    _avg?: SubOrderAvgOrderByAggregateInput
    _max?: SubOrderMaxOrderByAggregateInput
    _min?: SubOrderMinOrderByAggregateInput
    _sum?: SubOrderSumOrderByAggregateInput
  }

  export type SubOrderScalarWhereWithAggregatesInput = {
    AND?: SubOrderScalarWhereWithAggregatesInput | SubOrderScalarWhereWithAggregatesInput[]
    OR?: SubOrderScalarWhereWithAggregatesInput[]
    NOT?: SubOrderScalarWhereWithAggregatesInput | SubOrderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SubOrder"> | string
    orderId?: StringWithAggregatesFilter<"SubOrder"> | string
    vendorId?: StringWithAggregatesFilter<"SubOrder"> | string
    subtotalKobo?: BigIntWithAggregatesFilter<"SubOrder"> | bigint | number
    deliveryFeeKobo?: BigIntWithAggregatesFilter<"SubOrder"> | bigint | number
    platformFeeKobo?: BigIntWithAggregatesFilter<"SubOrder"> | bigint | number
    vendorPayoutKobo?: BigIntWithAggregatesFilter<"SubOrder"> | bigint | number
    status?: EnumOrderStatusWithAggregatesFilter<"SubOrder"> | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusWithAggregatesFilter<"SubOrder"> | $Enums.EscrowStatus
    bookingSlot?: DateTimeNullableWithAggregatesFilter<"SubOrder"> | Date | string | null
    bookingNotes?: StringNullableWithAggregatesFilter<"SubOrder"> | string | null
    deliveredAt?: DateTimeNullableWithAggregatesFilter<"SubOrder"> | Date | string | null
    confirmedAt?: DateTimeNullableWithAggregatesFilter<"SubOrder"> | Date | string | null
    releasedAt?: DateTimeNullableWithAggregatesFilter<"SubOrder"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"SubOrder"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SubOrder"> | Date | string
  }

  export type OrderItemWhereInput = {
    AND?: OrderItemWhereInput | OrderItemWhereInput[]
    OR?: OrderItemWhereInput[]
    NOT?: OrderItemWhereInput | OrderItemWhereInput[]
    id?: StringFilter<"OrderItem"> | string
    subOrderId?: StringFilter<"OrderItem"> | string
    listingId?: StringFilter<"OrderItem"> | string
    titleSnapshot?: StringFilter<"OrderItem"> | string
    unitPriceKobo?: BigIntFilter<"OrderItem"> | bigint | number
    quantity?: IntFilter<"OrderItem"> | number
    fulfillment?: EnumFulfillmentTypeFilter<"OrderItem"> | $Enums.FulfillmentType
    subOrder?: XOR<SubOrderScalarRelationFilter, SubOrderWhereInput>
    listing?: XOR<ListingScalarRelationFilter, ListingWhereInput>
  }

  export type OrderItemOrderByWithRelationInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    listingId?: SortOrder
    titleSnapshot?: SortOrder
    unitPriceKobo?: SortOrder
    quantity?: SortOrder
    fulfillment?: SortOrder
    subOrder?: SubOrderOrderByWithRelationInput
    listing?: ListingOrderByWithRelationInput
  }

  export type OrderItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderItemWhereInput | OrderItemWhereInput[]
    OR?: OrderItemWhereInput[]
    NOT?: OrderItemWhereInput | OrderItemWhereInput[]
    subOrderId?: StringFilter<"OrderItem"> | string
    listingId?: StringFilter<"OrderItem"> | string
    titleSnapshot?: StringFilter<"OrderItem"> | string
    unitPriceKobo?: BigIntFilter<"OrderItem"> | bigint | number
    quantity?: IntFilter<"OrderItem"> | number
    fulfillment?: EnumFulfillmentTypeFilter<"OrderItem"> | $Enums.FulfillmentType
    subOrder?: XOR<SubOrderScalarRelationFilter, SubOrderWhereInput>
    listing?: XOR<ListingScalarRelationFilter, ListingWhereInput>
  }, "id">

  export type OrderItemOrderByWithAggregationInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    listingId?: SortOrder
    titleSnapshot?: SortOrder
    unitPriceKobo?: SortOrder
    quantity?: SortOrder
    fulfillment?: SortOrder
    _count?: OrderItemCountOrderByAggregateInput
    _avg?: OrderItemAvgOrderByAggregateInput
    _max?: OrderItemMaxOrderByAggregateInput
    _min?: OrderItemMinOrderByAggregateInput
    _sum?: OrderItemSumOrderByAggregateInput
  }

  export type OrderItemScalarWhereWithAggregatesInput = {
    AND?: OrderItemScalarWhereWithAggregatesInput | OrderItemScalarWhereWithAggregatesInput[]
    OR?: OrderItemScalarWhereWithAggregatesInput[]
    NOT?: OrderItemScalarWhereWithAggregatesInput | OrderItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OrderItem"> | string
    subOrderId?: StringWithAggregatesFilter<"OrderItem"> | string
    listingId?: StringWithAggregatesFilter<"OrderItem"> | string
    titleSnapshot?: StringWithAggregatesFilter<"OrderItem"> | string
    unitPriceKobo?: BigIntWithAggregatesFilter<"OrderItem"> | bigint | number
    quantity?: IntWithAggregatesFilter<"OrderItem"> | number
    fulfillment?: EnumFulfillmentTypeWithAggregatesFilter<"OrderItem"> | $Enums.FulfillmentType
  }

  export type WalletLedgerWhereInput = {
    AND?: WalletLedgerWhereInput | WalletLedgerWhereInput[]
    OR?: WalletLedgerWhereInput[]
    NOT?: WalletLedgerWhereInput | WalletLedgerWhereInput[]
    id?: StringFilter<"WalletLedger"> | string
    vendorId?: StringFilter<"WalletLedger"> | string
    subOrderId?: StringNullableFilter<"WalletLedger"> | string | null
    type?: EnumLedgerEntryTypeFilter<"WalletLedger"> | $Enums.LedgerEntryType
    amountKobo?: BigIntFilter<"WalletLedger"> | bigint | number
    description?: StringFilter<"WalletLedger"> | string
    reference?: StringNullableFilter<"WalletLedger"> | string | null
    createdAt?: DateTimeFilter<"WalletLedger"> | Date | string
    vendor?: XOR<VendorScalarRelationFilter, VendorWhereInput>
    subOrder?: XOR<SubOrderNullableScalarRelationFilter, SubOrderWhereInput> | null
  }

  export type WalletLedgerOrderByWithRelationInput = {
    id?: SortOrder
    vendorId?: SortOrder
    subOrderId?: SortOrderInput | SortOrder
    type?: SortOrder
    amountKobo?: SortOrder
    description?: SortOrder
    reference?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    vendor?: VendorOrderByWithRelationInput
    subOrder?: SubOrderOrderByWithRelationInput
  }

  export type WalletLedgerWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WalletLedgerWhereInput | WalletLedgerWhereInput[]
    OR?: WalletLedgerWhereInput[]
    NOT?: WalletLedgerWhereInput | WalletLedgerWhereInput[]
    vendorId?: StringFilter<"WalletLedger"> | string
    subOrderId?: StringNullableFilter<"WalletLedger"> | string | null
    type?: EnumLedgerEntryTypeFilter<"WalletLedger"> | $Enums.LedgerEntryType
    amountKobo?: BigIntFilter<"WalletLedger"> | bigint | number
    description?: StringFilter<"WalletLedger"> | string
    reference?: StringNullableFilter<"WalletLedger"> | string | null
    createdAt?: DateTimeFilter<"WalletLedger"> | Date | string
    vendor?: XOR<VendorScalarRelationFilter, VendorWhereInput>
    subOrder?: XOR<SubOrderNullableScalarRelationFilter, SubOrderWhereInput> | null
  }, "id">

  export type WalletLedgerOrderByWithAggregationInput = {
    id?: SortOrder
    vendorId?: SortOrder
    subOrderId?: SortOrderInput | SortOrder
    type?: SortOrder
    amountKobo?: SortOrder
    description?: SortOrder
    reference?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: WalletLedgerCountOrderByAggregateInput
    _avg?: WalletLedgerAvgOrderByAggregateInput
    _max?: WalletLedgerMaxOrderByAggregateInput
    _min?: WalletLedgerMinOrderByAggregateInput
    _sum?: WalletLedgerSumOrderByAggregateInput
  }

  export type WalletLedgerScalarWhereWithAggregatesInput = {
    AND?: WalletLedgerScalarWhereWithAggregatesInput | WalletLedgerScalarWhereWithAggregatesInput[]
    OR?: WalletLedgerScalarWhereWithAggregatesInput[]
    NOT?: WalletLedgerScalarWhereWithAggregatesInput | WalletLedgerScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WalletLedger"> | string
    vendorId?: StringWithAggregatesFilter<"WalletLedger"> | string
    subOrderId?: StringNullableWithAggregatesFilter<"WalletLedger"> | string | null
    type?: EnumLedgerEntryTypeWithAggregatesFilter<"WalletLedger"> | $Enums.LedgerEntryType
    amountKobo?: BigIntWithAggregatesFilter<"WalletLedger"> | bigint | number
    description?: StringWithAggregatesFilter<"WalletLedger"> | string
    reference?: StringNullableWithAggregatesFilter<"WalletLedger"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WalletLedger"> | Date | string
  }

  export type DisputeWhereInput = {
    AND?: DisputeWhereInput | DisputeWhereInput[]
    OR?: DisputeWhereInput[]
    NOT?: DisputeWhereInput | DisputeWhereInput[]
    id?: StringFilter<"Dispute"> | string
    subOrderId?: StringFilter<"Dispute"> | string
    reason?: StringFilter<"Dispute"> | string
    details?: StringFilter<"Dispute"> | string
    isResolved?: BoolFilter<"Dispute"> | boolean
    resolution?: StringNullableFilter<"Dispute"> | string | null
    createdAt?: DateTimeFilter<"Dispute"> | Date | string
    resolvedAt?: DateTimeNullableFilter<"Dispute"> | Date | string | null
    subOrder?: XOR<SubOrderScalarRelationFilter, SubOrderWhereInput>
  }

  export type DisputeOrderByWithRelationInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    reason?: SortOrder
    details?: SortOrder
    isResolved?: SortOrder
    resolution?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    subOrder?: SubOrderOrderByWithRelationInput
  }

  export type DisputeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DisputeWhereInput | DisputeWhereInput[]
    OR?: DisputeWhereInput[]
    NOT?: DisputeWhereInput | DisputeWhereInput[]
    subOrderId?: StringFilter<"Dispute"> | string
    reason?: StringFilter<"Dispute"> | string
    details?: StringFilter<"Dispute"> | string
    isResolved?: BoolFilter<"Dispute"> | boolean
    resolution?: StringNullableFilter<"Dispute"> | string | null
    createdAt?: DateTimeFilter<"Dispute"> | Date | string
    resolvedAt?: DateTimeNullableFilter<"Dispute"> | Date | string | null
    subOrder?: XOR<SubOrderScalarRelationFilter, SubOrderWhereInput>
  }, "id">

  export type DisputeOrderByWithAggregationInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    reason?: SortOrder
    details?: SortOrder
    isResolved?: SortOrder
    resolution?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    resolvedAt?: SortOrderInput | SortOrder
    _count?: DisputeCountOrderByAggregateInput
    _max?: DisputeMaxOrderByAggregateInput
    _min?: DisputeMinOrderByAggregateInput
  }

  export type DisputeScalarWhereWithAggregatesInput = {
    AND?: DisputeScalarWhereWithAggregatesInput | DisputeScalarWhereWithAggregatesInput[]
    OR?: DisputeScalarWhereWithAggregatesInput[]
    NOT?: DisputeScalarWhereWithAggregatesInput | DisputeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Dispute"> | string
    subOrderId?: StringWithAggregatesFilter<"Dispute"> | string
    reason?: StringWithAggregatesFilter<"Dispute"> | string
    details?: StringWithAggregatesFilter<"Dispute"> | string
    isResolved?: BoolWithAggregatesFilter<"Dispute"> | boolean
    resolution?: StringNullableWithAggregatesFilter<"Dispute"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Dispute"> | Date | string
    resolvedAt?: DateTimeNullableWithAggregatesFilter<"Dispute"> | Date | string | null
  }

  export type UserCreateInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    vendorProfile?: VendorCreateNestedOneWithoutUserInput
    orders?: OrderCreateNestedManyWithoutBuyerInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    vendorProfile?: VendorUncheckedCreateNestedOneWithoutUserInput
    orders?: OrderUncheckedCreateNestedManyWithoutBuyerInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendorProfile?: VendorUpdateOneWithoutUserNestedInput
    orders?: OrderUpdateManyWithoutBuyerNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendorProfile?: VendorUncheckedUpdateOneWithoutUserNestedInput
    orders?: OrderUncheckedUpdateManyWithoutBuyerNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VendorCreateInput = {
    id?: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutVendorProfileInput
    listings?: ListingCreateNestedManyWithoutVendorInput
    subOrders?: SubOrderCreateNestedManyWithoutVendorInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutVendorInput
  }

  export type VendorUncheckedCreateInput = {
    id?: string
    userId: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    listings?: ListingUncheckedCreateNestedManyWithoutVendorInput
    subOrders?: SubOrderUncheckedCreateNestedManyWithoutVendorInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutVendorInput
  }

  export type VendorUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutVendorProfileNestedInput
    listings?: ListingUpdateManyWithoutVendorNestedInput
    subOrders?: SubOrderUpdateManyWithoutVendorNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutVendorNestedInput
  }

  export type VendorUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    listings?: ListingUncheckedUpdateManyWithoutVendorNestedInput
    subOrders?: SubOrderUncheckedUpdateManyWithoutVendorNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutVendorNestedInput
  }

  export type VendorCreateManyInput = {
    id?: string
    userId: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VendorUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VendorUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ListingCreateInput = {
    id?: string
    type?: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint | number
    currency?: string
    stock?: number | null
    durationMinutes?: number | null
    locationLabel?: string | null
    images?: ListingCreateimagesInput | string[]
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    vendor: VendorCreateNestedOneWithoutListingsInput
    orderItems?: OrderItemCreateNestedManyWithoutListingInput
  }

  export type ListingUncheckedCreateInput = {
    id?: string
    vendorId: string
    type?: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint | number
    currency?: string
    stock?: number | null
    durationMinutes?: number | null
    locationLabel?: string | null
    images?: ListingCreateimagesInput | string[]
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    orderItems?: OrderItemUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendor?: VendorUpdateOneRequiredWithoutListingsNestedInput
    orderItems?: OrderItemUpdateManyWithoutListingNestedInput
  }

  export type ListingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderItems?: OrderItemUncheckedUpdateManyWithoutListingNestedInput
  }

  export type ListingCreateManyInput = {
    id?: string
    vendorId: string
    type?: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint | number
    currency?: string
    stock?: number | null
    durationMinutes?: number | null
    locationLabel?: string | null
    images?: ListingCreateimagesInput | string[]
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ListingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ListingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateInput = {
    id?: string
    orderNumber: string
    customerName?: string | null
    customerEmail: string
    customerPhone?: string | null
    deliveryAddress?: string | null
    deliveryCity?: string | null
    deliveryState?: string | null
    totalAmountKobo: bigint | number
    currency?: string
    paystackRef: string
    paystackAccess?: string | null
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    buyer: UserCreateNestedOneWithoutOrdersInput
    subOrders?: SubOrderCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateInput = {
    id?: string
    orderNumber: string
    buyerId: string
    customerName?: string | null
    customerEmail: string
    customerPhone?: string | null
    deliveryAddress?: string | null
    deliveryCity?: string | null
    deliveryState?: string | null
    totalAmountKobo: bigint | number
    currency?: string
    paystackRef: string
    paystackAccess?: string | null
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    subOrders?: SubOrderUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buyer?: UserUpdateOneRequiredWithoutOrdersNestedInput
    subOrders?: SubOrderUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    buyerId?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subOrders?: SubOrderUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderCreateManyInput = {
    id?: string
    orderNumber: string
    buyerId: string
    customerName?: string | null
    customerEmail: string
    customerPhone?: string | null
    deliveryAddress?: string | null
    deliveryCity?: string | null
    deliveryState?: string | null
    totalAmountKobo: bigint | number
    currency?: string
    paystackRef: string
    paystackAccess?: string | null
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    buyerId?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubOrderCreateInput = {
    id?: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    order: OrderCreateNestedOneWithoutSubOrdersInput
    vendor: VendorCreateNestedOneWithoutSubOrdersInput
    items?: OrderItemCreateNestedManyWithoutSubOrderInput
    disputes?: DisputeCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderUncheckedCreateInput = {
    id?: string
    orderId: string
    vendorId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutSubOrderInput
    disputes?: DisputeUncheckedCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutSubOrdersNestedInput
    vendor?: VendorUpdateOneRequiredWithoutSubOrdersNestedInput
    items?: OrderItemUpdateManyWithoutSubOrderNestedInput
    disputes?: DisputeUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutSubOrderNestedInput
    disputes?: DisputeUncheckedUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderCreateManyInput = {
    id?: string
    orderId: string
    vendorId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubOrderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubOrderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemCreateInput = {
    id?: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
    subOrder: SubOrderCreateNestedOneWithoutItemsInput
    listing: ListingCreateNestedOneWithoutOrderItemsInput
  }

  export type OrderItemUncheckedCreateInput = {
    id?: string
    subOrderId: string
    listingId: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
  }

  export type OrderItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
    subOrder?: SubOrderUpdateOneRequiredWithoutItemsNestedInput
    listing?: ListingUpdateOneRequiredWithoutOrderItemsNestedInput
  }

  export type OrderItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subOrderId?: StringFieldUpdateOperationsInput | string
    listingId?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
  }

  export type OrderItemCreateManyInput = {
    id?: string
    subOrderId: string
    listingId: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
  }

  export type OrderItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
  }

  export type OrderItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    subOrderId?: StringFieldUpdateOperationsInput | string
    listingId?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
  }

  export type WalletLedgerCreateInput = {
    id?: string
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
    vendor: VendorCreateNestedOneWithoutLedgerEntriesInput
    subOrder?: SubOrderCreateNestedOneWithoutLedgerEntriesInput
  }

  export type WalletLedgerUncheckedCreateInput = {
    id?: string
    vendorId: string
    subOrderId?: string | null
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
  }

  export type WalletLedgerUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendor?: VendorUpdateOneRequiredWithoutLedgerEntriesNestedInput
    subOrder?: SubOrderUpdateOneWithoutLedgerEntriesNestedInput
  }

  export type WalletLedgerUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletLedgerCreateManyInput = {
    id?: string
    vendorId: string
    subOrderId?: string | null
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
  }

  export type WalletLedgerUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletLedgerUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DisputeCreateInput = {
    id?: string
    reason: string
    details: string
    isResolved?: boolean
    resolution?: string | null
    createdAt?: Date | string
    resolvedAt?: Date | string | null
    subOrder: SubOrderCreateNestedOneWithoutDisputesInput
  }

  export type DisputeUncheckedCreateInput = {
    id?: string
    subOrderId: string
    reason: string
    details: string
    isResolved?: boolean
    resolution?: string | null
    createdAt?: Date | string
    resolvedAt?: Date | string | null
  }

  export type DisputeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    details?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    subOrder?: SubOrderUpdateOneRequiredWithoutDisputesNestedInput
  }

  export type DisputeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subOrderId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    details?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DisputeCreateManyInput = {
    id?: string
    subOrderId: string
    reason: string
    details: string
    isResolved?: boolean
    resolution?: string | null
    createdAt?: Date | string
    resolvedAt?: Date | string | null
  }

  export type DisputeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    details?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DisputeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    subOrderId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    details?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type VendorNullableScalarRelationFilter = {
    is?: VendorWhereInput | null
    isNot?: VendorWhereInput | null
  }

  export type OrderListRelationFilter = {
    every?: OrderWhereInput
    some?: OrderWhereInput
    none?: OrderWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ListingListRelationFilter = {
    every?: ListingWhereInput
    some?: ListingWhereInput
    none?: ListingWhereInput
  }

  export type SubOrderListRelationFilter = {
    every?: SubOrderWhereInput
    some?: SubOrderWhereInput
    none?: SubOrderWhereInput
  }

  export type WalletLedgerListRelationFilter = {
    every?: WalletLedgerWhereInput
    some?: WalletLedgerWhereInput
    none?: WalletLedgerWhereInput
  }

  export type ListingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SubOrderOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WalletLedgerOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VendorCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    storeName?: SortOrder
    slug?: SortOrder
    tagline?: SortOrder
    bio?: SortOrder
    city?: SortOrder
    state?: SortOrder
    logoUrl?: SortOrder
    isVerified?: SortOrder
    commissionRateBps?: SortOrder
    bankName?: SortOrder
    bankCode?: SortOrder
    accountNumber?: SortOrder
    accountName?: SortOrder
    paystackRecipient?: SortOrder
    availableBalanceKobo?: SortOrder
    pendingEscrowKobo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VendorAvgOrderByAggregateInput = {
    commissionRateBps?: SortOrder
    availableBalanceKobo?: SortOrder
    pendingEscrowKobo?: SortOrder
  }

  export type VendorMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    storeName?: SortOrder
    slug?: SortOrder
    tagline?: SortOrder
    bio?: SortOrder
    city?: SortOrder
    state?: SortOrder
    logoUrl?: SortOrder
    isVerified?: SortOrder
    commissionRateBps?: SortOrder
    bankName?: SortOrder
    bankCode?: SortOrder
    accountNumber?: SortOrder
    accountName?: SortOrder
    paystackRecipient?: SortOrder
    availableBalanceKobo?: SortOrder
    pendingEscrowKobo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VendorMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    storeName?: SortOrder
    slug?: SortOrder
    tagline?: SortOrder
    bio?: SortOrder
    city?: SortOrder
    state?: SortOrder
    logoUrl?: SortOrder
    isVerified?: SortOrder
    commissionRateBps?: SortOrder
    bankName?: SortOrder
    bankCode?: SortOrder
    accountNumber?: SortOrder
    accountName?: SortOrder
    paystackRecipient?: SortOrder
    availableBalanceKobo?: SortOrder
    pendingEscrowKobo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VendorSumOrderByAggregateInput = {
    commissionRateBps?: SortOrder
    availableBalanceKobo?: SortOrder
    pendingEscrowKobo?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type EnumListingTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ListingType | EnumListingTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ListingType[] | ListEnumListingTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ListingType[] | ListEnumListingTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumListingTypeFilter<$PrismaModel> | $Enums.ListingType
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type VendorScalarRelationFilter = {
    is?: VendorWhereInput
    isNot?: VendorWhereInput
  }

  export type OrderItemListRelationFilter = {
    every?: OrderItemWhereInput
    some?: OrderItemWhereInput
    none?: OrderItemWhereInput
  }

  export type OrderItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ListingVendorIdSlugCompoundUniqueInput = {
    vendorId: string
    slug: string
  }

  export type ListingCountOrderByAggregateInput = {
    id?: SortOrder
    vendorId?: SortOrder
    type?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    category?: SortOrder
    priceKobo?: SortOrder
    currency?: SortOrder
    stock?: SortOrder
    durationMinutes?: SortOrder
    locationLabel?: SortOrder
    images?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ListingAvgOrderByAggregateInput = {
    priceKobo?: SortOrder
    stock?: SortOrder
    durationMinutes?: SortOrder
  }

  export type ListingMaxOrderByAggregateInput = {
    id?: SortOrder
    vendorId?: SortOrder
    type?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    category?: SortOrder
    priceKobo?: SortOrder
    currency?: SortOrder
    stock?: SortOrder
    durationMinutes?: SortOrder
    locationLabel?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ListingMinOrderByAggregateInput = {
    id?: SortOrder
    vendorId?: SortOrder
    type?: SortOrder
    title?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    category?: SortOrder
    priceKobo?: SortOrder
    currency?: SortOrder
    stock?: SortOrder
    durationMinutes?: SortOrder
    locationLabel?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ListingSumOrderByAggregateInput = {
    priceKobo?: SortOrder
    stock?: SortOrder
    durationMinutes?: SortOrder
  }

  export type EnumListingTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ListingType | EnumListingTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ListingType[] | ListEnumListingTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ListingType[] | ListEnumListingTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumListingTypeWithAggregatesFilter<$PrismaModel> | $Enums.ListingType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumListingTypeFilter<$PrismaModel>
    _max?: NestedEnumListingTypeFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type OrderCountOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    buyerId?: SortOrder
    customerName?: SortOrder
    customerEmail?: SortOrder
    customerPhone?: SortOrder
    deliveryAddress?: SortOrder
    deliveryCity?: SortOrder
    deliveryState?: SortOrder
    totalAmountKobo?: SortOrder
    currency?: SortOrder
    paystackRef?: SortOrder
    paystackAccess?: SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderAvgOrderByAggregateInput = {
    totalAmountKobo?: SortOrder
  }

  export type OrderMaxOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    buyerId?: SortOrder
    customerName?: SortOrder
    customerEmail?: SortOrder
    customerPhone?: SortOrder
    deliveryAddress?: SortOrder
    deliveryCity?: SortOrder
    deliveryState?: SortOrder
    totalAmountKobo?: SortOrder
    currency?: SortOrder
    paystackRef?: SortOrder
    paystackAccess?: SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderMinOrderByAggregateInput = {
    id?: SortOrder
    orderNumber?: SortOrder
    buyerId?: SortOrder
    customerName?: SortOrder
    customerEmail?: SortOrder
    customerPhone?: SortOrder
    deliveryAddress?: SortOrder
    deliveryCity?: SortOrder
    deliveryState?: SortOrder
    totalAmountKobo?: SortOrder
    currency?: SortOrder
    paystackRef?: SortOrder
    paystackAccess?: SortOrder
    isPaid?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OrderSumOrderByAggregateInput = {
    totalAmountKobo?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusFilter<$PrismaModel> | $Enums.OrderStatus
  }

  export type EnumEscrowStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EscrowStatus | EnumEscrowStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EscrowStatus[] | ListEnumEscrowStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EscrowStatus[] | ListEnumEscrowStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEscrowStatusFilter<$PrismaModel> | $Enums.EscrowStatus
  }

  export type OrderScalarRelationFilter = {
    is?: OrderWhereInput
    isNot?: OrderWhereInput
  }

  export type DisputeListRelationFilter = {
    every?: DisputeWhereInput
    some?: DisputeWhereInput
    none?: DisputeWhereInput
  }

  export type DisputeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SubOrderCountOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    vendorId?: SortOrder
    subtotalKobo?: SortOrder
    deliveryFeeKobo?: SortOrder
    platformFeeKobo?: SortOrder
    vendorPayoutKobo?: SortOrder
    status?: SortOrder
    escrowStatus?: SortOrder
    bookingSlot?: SortOrder
    bookingNotes?: SortOrder
    deliveredAt?: SortOrder
    confirmedAt?: SortOrder
    releasedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubOrderAvgOrderByAggregateInput = {
    subtotalKobo?: SortOrder
    deliveryFeeKobo?: SortOrder
    platformFeeKobo?: SortOrder
    vendorPayoutKobo?: SortOrder
  }

  export type SubOrderMaxOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    vendorId?: SortOrder
    subtotalKobo?: SortOrder
    deliveryFeeKobo?: SortOrder
    platformFeeKobo?: SortOrder
    vendorPayoutKobo?: SortOrder
    status?: SortOrder
    escrowStatus?: SortOrder
    bookingSlot?: SortOrder
    bookingNotes?: SortOrder
    deliveredAt?: SortOrder
    confirmedAt?: SortOrder
    releasedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubOrderMinOrderByAggregateInput = {
    id?: SortOrder
    orderId?: SortOrder
    vendorId?: SortOrder
    subtotalKobo?: SortOrder
    deliveryFeeKobo?: SortOrder
    platformFeeKobo?: SortOrder
    vendorPayoutKobo?: SortOrder
    status?: SortOrder
    escrowStatus?: SortOrder
    bookingSlot?: SortOrder
    bookingNotes?: SortOrder
    deliveredAt?: SortOrder
    confirmedAt?: SortOrder
    releasedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubOrderSumOrderByAggregateInput = {
    subtotalKobo?: SortOrder
    deliveryFeeKobo?: SortOrder
    platformFeeKobo?: SortOrder
    vendorPayoutKobo?: SortOrder
  }

  export type EnumOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumOrderStatusFilter<$PrismaModel>
  }

  export type EnumEscrowStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EscrowStatus | EnumEscrowStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EscrowStatus[] | ListEnumEscrowStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EscrowStatus[] | ListEnumEscrowStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEscrowStatusWithAggregatesFilter<$PrismaModel> | $Enums.EscrowStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEscrowStatusFilter<$PrismaModel>
    _max?: NestedEnumEscrowStatusFilter<$PrismaModel>
  }

  export type EnumFulfillmentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.FulfillmentType | EnumFulfillmentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.FulfillmentType[] | ListEnumFulfillmentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.FulfillmentType[] | ListEnumFulfillmentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumFulfillmentTypeFilter<$PrismaModel> | $Enums.FulfillmentType
  }

  export type SubOrderScalarRelationFilter = {
    is?: SubOrderWhereInput
    isNot?: SubOrderWhereInput
  }

  export type ListingScalarRelationFilter = {
    is?: ListingWhereInput
    isNot?: ListingWhereInput
  }

  export type OrderItemCountOrderByAggregateInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    listingId?: SortOrder
    titleSnapshot?: SortOrder
    unitPriceKobo?: SortOrder
    quantity?: SortOrder
    fulfillment?: SortOrder
  }

  export type OrderItemAvgOrderByAggregateInput = {
    unitPriceKobo?: SortOrder
    quantity?: SortOrder
  }

  export type OrderItemMaxOrderByAggregateInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    listingId?: SortOrder
    titleSnapshot?: SortOrder
    unitPriceKobo?: SortOrder
    quantity?: SortOrder
    fulfillment?: SortOrder
  }

  export type OrderItemMinOrderByAggregateInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    listingId?: SortOrder
    titleSnapshot?: SortOrder
    unitPriceKobo?: SortOrder
    quantity?: SortOrder
    fulfillment?: SortOrder
  }

  export type OrderItemSumOrderByAggregateInput = {
    unitPriceKobo?: SortOrder
    quantity?: SortOrder
  }

  export type EnumFulfillmentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FulfillmentType | EnumFulfillmentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.FulfillmentType[] | ListEnumFulfillmentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.FulfillmentType[] | ListEnumFulfillmentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumFulfillmentTypeWithAggregatesFilter<$PrismaModel> | $Enums.FulfillmentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFulfillmentTypeFilter<$PrismaModel>
    _max?: NestedEnumFulfillmentTypeFilter<$PrismaModel>
  }

  export type EnumLedgerEntryTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LedgerEntryType | EnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LedgerEntryType[] | ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LedgerEntryType[] | ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLedgerEntryTypeFilter<$PrismaModel> | $Enums.LedgerEntryType
  }

  export type SubOrderNullableScalarRelationFilter = {
    is?: SubOrderWhereInput | null
    isNot?: SubOrderWhereInput | null
  }

  export type WalletLedgerCountOrderByAggregateInput = {
    id?: SortOrder
    vendorId?: SortOrder
    subOrderId?: SortOrder
    type?: SortOrder
    amountKobo?: SortOrder
    description?: SortOrder
    reference?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletLedgerAvgOrderByAggregateInput = {
    amountKobo?: SortOrder
  }

  export type WalletLedgerMaxOrderByAggregateInput = {
    id?: SortOrder
    vendorId?: SortOrder
    subOrderId?: SortOrder
    type?: SortOrder
    amountKobo?: SortOrder
    description?: SortOrder
    reference?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletLedgerMinOrderByAggregateInput = {
    id?: SortOrder
    vendorId?: SortOrder
    subOrderId?: SortOrder
    type?: SortOrder
    amountKobo?: SortOrder
    description?: SortOrder
    reference?: SortOrder
    createdAt?: SortOrder
  }

  export type WalletLedgerSumOrderByAggregateInput = {
    amountKobo?: SortOrder
  }

  export type EnumLedgerEntryTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LedgerEntryType | EnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LedgerEntryType[] | ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LedgerEntryType[] | ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLedgerEntryTypeWithAggregatesFilter<$PrismaModel> | $Enums.LedgerEntryType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLedgerEntryTypeFilter<$PrismaModel>
    _max?: NestedEnumLedgerEntryTypeFilter<$PrismaModel>
  }

  export type DisputeCountOrderByAggregateInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    reason?: SortOrder
    details?: SortOrder
    isResolved?: SortOrder
    resolution?: SortOrder
    createdAt?: SortOrder
    resolvedAt?: SortOrder
  }

  export type DisputeMaxOrderByAggregateInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    reason?: SortOrder
    details?: SortOrder
    isResolved?: SortOrder
    resolution?: SortOrder
    createdAt?: SortOrder
    resolvedAt?: SortOrder
  }

  export type DisputeMinOrderByAggregateInput = {
    id?: SortOrder
    subOrderId?: SortOrder
    reason?: SortOrder
    details?: SortOrder
    isResolved?: SortOrder
    resolution?: SortOrder
    createdAt?: SortOrder
    resolvedAt?: SortOrder
  }

  export type VendorCreateNestedOneWithoutUserInput = {
    create?: XOR<VendorCreateWithoutUserInput, VendorUncheckedCreateWithoutUserInput>
    connectOrCreate?: VendorCreateOrConnectWithoutUserInput
    connect?: VendorWhereUniqueInput
  }

  export type OrderCreateNestedManyWithoutBuyerInput = {
    create?: XOR<OrderCreateWithoutBuyerInput, OrderUncheckedCreateWithoutBuyerInput> | OrderCreateWithoutBuyerInput[] | OrderUncheckedCreateWithoutBuyerInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutBuyerInput | OrderCreateOrConnectWithoutBuyerInput[]
    createMany?: OrderCreateManyBuyerInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
  }

  export type VendorUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<VendorCreateWithoutUserInput, VendorUncheckedCreateWithoutUserInput>
    connectOrCreate?: VendorCreateOrConnectWithoutUserInput
    connect?: VendorWhereUniqueInput
  }

  export type OrderUncheckedCreateNestedManyWithoutBuyerInput = {
    create?: XOR<OrderCreateWithoutBuyerInput, OrderUncheckedCreateWithoutBuyerInput> | OrderCreateWithoutBuyerInput[] | OrderUncheckedCreateWithoutBuyerInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutBuyerInput | OrderCreateOrConnectWithoutBuyerInput[]
    createMany?: OrderCreateManyBuyerInputEnvelope
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type VendorUpdateOneWithoutUserNestedInput = {
    create?: XOR<VendorCreateWithoutUserInput, VendorUncheckedCreateWithoutUserInput>
    connectOrCreate?: VendorCreateOrConnectWithoutUserInput
    upsert?: VendorUpsertWithoutUserInput
    disconnect?: VendorWhereInput | boolean
    delete?: VendorWhereInput | boolean
    connect?: VendorWhereUniqueInput
    update?: XOR<XOR<VendorUpdateToOneWithWhereWithoutUserInput, VendorUpdateWithoutUserInput>, VendorUncheckedUpdateWithoutUserInput>
  }

  export type OrderUpdateManyWithoutBuyerNestedInput = {
    create?: XOR<OrderCreateWithoutBuyerInput, OrderUncheckedCreateWithoutBuyerInput> | OrderCreateWithoutBuyerInput[] | OrderUncheckedCreateWithoutBuyerInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutBuyerInput | OrderCreateOrConnectWithoutBuyerInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutBuyerInput | OrderUpsertWithWhereUniqueWithoutBuyerInput[]
    createMany?: OrderCreateManyBuyerInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutBuyerInput | OrderUpdateWithWhereUniqueWithoutBuyerInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutBuyerInput | OrderUpdateManyWithWhereWithoutBuyerInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type VendorUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<VendorCreateWithoutUserInput, VendorUncheckedCreateWithoutUserInput>
    connectOrCreate?: VendorCreateOrConnectWithoutUserInput
    upsert?: VendorUpsertWithoutUserInput
    disconnect?: VendorWhereInput | boolean
    delete?: VendorWhereInput | boolean
    connect?: VendorWhereUniqueInput
    update?: XOR<XOR<VendorUpdateToOneWithWhereWithoutUserInput, VendorUpdateWithoutUserInput>, VendorUncheckedUpdateWithoutUserInput>
  }

  export type OrderUncheckedUpdateManyWithoutBuyerNestedInput = {
    create?: XOR<OrderCreateWithoutBuyerInput, OrderUncheckedCreateWithoutBuyerInput> | OrderCreateWithoutBuyerInput[] | OrderUncheckedCreateWithoutBuyerInput[]
    connectOrCreate?: OrderCreateOrConnectWithoutBuyerInput | OrderCreateOrConnectWithoutBuyerInput[]
    upsert?: OrderUpsertWithWhereUniqueWithoutBuyerInput | OrderUpsertWithWhereUniqueWithoutBuyerInput[]
    createMany?: OrderCreateManyBuyerInputEnvelope
    set?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    disconnect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    delete?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    connect?: OrderWhereUniqueInput | OrderWhereUniqueInput[]
    update?: OrderUpdateWithWhereUniqueWithoutBuyerInput | OrderUpdateWithWhereUniqueWithoutBuyerInput[]
    updateMany?: OrderUpdateManyWithWhereWithoutBuyerInput | OrderUpdateManyWithWhereWithoutBuyerInput[]
    deleteMany?: OrderScalarWhereInput | OrderScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutVendorProfileInput = {
    create?: XOR<UserCreateWithoutVendorProfileInput, UserUncheckedCreateWithoutVendorProfileInput>
    connectOrCreate?: UserCreateOrConnectWithoutVendorProfileInput
    connect?: UserWhereUniqueInput
  }

  export type ListingCreateNestedManyWithoutVendorInput = {
    create?: XOR<ListingCreateWithoutVendorInput, ListingUncheckedCreateWithoutVendorInput> | ListingCreateWithoutVendorInput[] | ListingUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: ListingCreateOrConnectWithoutVendorInput | ListingCreateOrConnectWithoutVendorInput[]
    createMany?: ListingCreateManyVendorInputEnvelope
    connect?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
  }

  export type SubOrderCreateNestedManyWithoutVendorInput = {
    create?: XOR<SubOrderCreateWithoutVendorInput, SubOrderUncheckedCreateWithoutVendorInput> | SubOrderCreateWithoutVendorInput[] | SubOrderUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: SubOrderCreateOrConnectWithoutVendorInput | SubOrderCreateOrConnectWithoutVendorInput[]
    createMany?: SubOrderCreateManyVendorInputEnvelope
    connect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
  }

  export type WalletLedgerCreateNestedManyWithoutVendorInput = {
    create?: XOR<WalletLedgerCreateWithoutVendorInput, WalletLedgerUncheckedCreateWithoutVendorInput> | WalletLedgerCreateWithoutVendorInput[] | WalletLedgerUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: WalletLedgerCreateOrConnectWithoutVendorInput | WalletLedgerCreateOrConnectWithoutVendorInput[]
    createMany?: WalletLedgerCreateManyVendorInputEnvelope
    connect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
  }

  export type ListingUncheckedCreateNestedManyWithoutVendorInput = {
    create?: XOR<ListingCreateWithoutVendorInput, ListingUncheckedCreateWithoutVendorInput> | ListingCreateWithoutVendorInput[] | ListingUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: ListingCreateOrConnectWithoutVendorInput | ListingCreateOrConnectWithoutVendorInput[]
    createMany?: ListingCreateManyVendorInputEnvelope
    connect?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
  }

  export type SubOrderUncheckedCreateNestedManyWithoutVendorInput = {
    create?: XOR<SubOrderCreateWithoutVendorInput, SubOrderUncheckedCreateWithoutVendorInput> | SubOrderCreateWithoutVendorInput[] | SubOrderUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: SubOrderCreateOrConnectWithoutVendorInput | SubOrderCreateOrConnectWithoutVendorInput[]
    createMany?: SubOrderCreateManyVendorInputEnvelope
    connect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
  }

  export type WalletLedgerUncheckedCreateNestedManyWithoutVendorInput = {
    create?: XOR<WalletLedgerCreateWithoutVendorInput, WalletLedgerUncheckedCreateWithoutVendorInput> | WalletLedgerCreateWithoutVendorInput[] | WalletLedgerUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: WalletLedgerCreateOrConnectWithoutVendorInput | WalletLedgerCreateOrConnectWithoutVendorInput[]
    createMany?: WalletLedgerCreateManyVendorInputEnvelope
    connect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type UserUpdateOneRequiredWithoutVendorProfileNestedInput = {
    create?: XOR<UserCreateWithoutVendorProfileInput, UserUncheckedCreateWithoutVendorProfileInput>
    connectOrCreate?: UserCreateOrConnectWithoutVendorProfileInput
    upsert?: UserUpsertWithoutVendorProfileInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutVendorProfileInput, UserUpdateWithoutVendorProfileInput>, UserUncheckedUpdateWithoutVendorProfileInput>
  }

  export type ListingUpdateManyWithoutVendorNestedInput = {
    create?: XOR<ListingCreateWithoutVendorInput, ListingUncheckedCreateWithoutVendorInput> | ListingCreateWithoutVendorInput[] | ListingUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: ListingCreateOrConnectWithoutVendorInput | ListingCreateOrConnectWithoutVendorInput[]
    upsert?: ListingUpsertWithWhereUniqueWithoutVendorInput | ListingUpsertWithWhereUniqueWithoutVendorInput[]
    createMany?: ListingCreateManyVendorInputEnvelope
    set?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
    disconnect?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
    delete?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
    connect?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
    update?: ListingUpdateWithWhereUniqueWithoutVendorInput | ListingUpdateWithWhereUniqueWithoutVendorInput[]
    updateMany?: ListingUpdateManyWithWhereWithoutVendorInput | ListingUpdateManyWithWhereWithoutVendorInput[]
    deleteMany?: ListingScalarWhereInput | ListingScalarWhereInput[]
  }

  export type SubOrderUpdateManyWithoutVendorNestedInput = {
    create?: XOR<SubOrderCreateWithoutVendorInput, SubOrderUncheckedCreateWithoutVendorInput> | SubOrderCreateWithoutVendorInput[] | SubOrderUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: SubOrderCreateOrConnectWithoutVendorInput | SubOrderCreateOrConnectWithoutVendorInput[]
    upsert?: SubOrderUpsertWithWhereUniqueWithoutVendorInput | SubOrderUpsertWithWhereUniqueWithoutVendorInput[]
    createMany?: SubOrderCreateManyVendorInputEnvelope
    set?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    disconnect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    delete?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    connect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    update?: SubOrderUpdateWithWhereUniqueWithoutVendorInput | SubOrderUpdateWithWhereUniqueWithoutVendorInput[]
    updateMany?: SubOrderUpdateManyWithWhereWithoutVendorInput | SubOrderUpdateManyWithWhereWithoutVendorInput[]
    deleteMany?: SubOrderScalarWhereInput | SubOrderScalarWhereInput[]
  }

  export type WalletLedgerUpdateManyWithoutVendorNestedInput = {
    create?: XOR<WalletLedgerCreateWithoutVendorInput, WalletLedgerUncheckedCreateWithoutVendorInput> | WalletLedgerCreateWithoutVendorInput[] | WalletLedgerUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: WalletLedgerCreateOrConnectWithoutVendorInput | WalletLedgerCreateOrConnectWithoutVendorInput[]
    upsert?: WalletLedgerUpsertWithWhereUniqueWithoutVendorInput | WalletLedgerUpsertWithWhereUniqueWithoutVendorInput[]
    createMany?: WalletLedgerCreateManyVendorInputEnvelope
    set?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    disconnect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    delete?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    connect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    update?: WalletLedgerUpdateWithWhereUniqueWithoutVendorInput | WalletLedgerUpdateWithWhereUniqueWithoutVendorInput[]
    updateMany?: WalletLedgerUpdateManyWithWhereWithoutVendorInput | WalletLedgerUpdateManyWithWhereWithoutVendorInput[]
    deleteMany?: WalletLedgerScalarWhereInput | WalletLedgerScalarWhereInput[]
  }

  export type ListingUncheckedUpdateManyWithoutVendorNestedInput = {
    create?: XOR<ListingCreateWithoutVendorInput, ListingUncheckedCreateWithoutVendorInput> | ListingCreateWithoutVendorInput[] | ListingUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: ListingCreateOrConnectWithoutVendorInput | ListingCreateOrConnectWithoutVendorInput[]
    upsert?: ListingUpsertWithWhereUniqueWithoutVendorInput | ListingUpsertWithWhereUniqueWithoutVendorInput[]
    createMany?: ListingCreateManyVendorInputEnvelope
    set?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
    disconnect?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
    delete?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
    connect?: ListingWhereUniqueInput | ListingWhereUniqueInput[]
    update?: ListingUpdateWithWhereUniqueWithoutVendorInput | ListingUpdateWithWhereUniqueWithoutVendorInput[]
    updateMany?: ListingUpdateManyWithWhereWithoutVendorInput | ListingUpdateManyWithWhereWithoutVendorInput[]
    deleteMany?: ListingScalarWhereInput | ListingScalarWhereInput[]
  }

  export type SubOrderUncheckedUpdateManyWithoutVendorNestedInput = {
    create?: XOR<SubOrderCreateWithoutVendorInput, SubOrderUncheckedCreateWithoutVendorInput> | SubOrderCreateWithoutVendorInput[] | SubOrderUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: SubOrderCreateOrConnectWithoutVendorInput | SubOrderCreateOrConnectWithoutVendorInput[]
    upsert?: SubOrderUpsertWithWhereUniqueWithoutVendorInput | SubOrderUpsertWithWhereUniqueWithoutVendorInput[]
    createMany?: SubOrderCreateManyVendorInputEnvelope
    set?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    disconnect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    delete?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    connect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    update?: SubOrderUpdateWithWhereUniqueWithoutVendorInput | SubOrderUpdateWithWhereUniqueWithoutVendorInput[]
    updateMany?: SubOrderUpdateManyWithWhereWithoutVendorInput | SubOrderUpdateManyWithWhereWithoutVendorInput[]
    deleteMany?: SubOrderScalarWhereInput | SubOrderScalarWhereInput[]
  }

  export type WalletLedgerUncheckedUpdateManyWithoutVendorNestedInput = {
    create?: XOR<WalletLedgerCreateWithoutVendorInput, WalletLedgerUncheckedCreateWithoutVendorInput> | WalletLedgerCreateWithoutVendorInput[] | WalletLedgerUncheckedCreateWithoutVendorInput[]
    connectOrCreate?: WalletLedgerCreateOrConnectWithoutVendorInput | WalletLedgerCreateOrConnectWithoutVendorInput[]
    upsert?: WalletLedgerUpsertWithWhereUniqueWithoutVendorInput | WalletLedgerUpsertWithWhereUniqueWithoutVendorInput[]
    createMany?: WalletLedgerCreateManyVendorInputEnvelope
    set?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    disconnect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    delete?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    connect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    update?: WalletLedgerUpdateWithWhereUniqueWithoutVendorInput | WalletLedgerUpdateWithWhereUniqueWithoutVendorInput[]
    updateMany?: WalletLedgerUpdateManyWithWhereWithoutVendorInput | WalletLedgerUpdateManyWithWhereWithoutVendorInput[]
    deleteMany?: WalletLedgerScalarWhereInput | WalletLedgerScalarWhereInput[]
  }

  export type ListingCreateimagesInput = {
    set: string[]
  }

  export type VendorCreateNestedOneWithoutListingsInput = {
    create?: XOR<VendorCreateWithoutListingsInput, VendorUncheckedCreateWithoutListingsInput>
    connectOrCreate?: VendorCreateOrConnectWithoutListingsInput
    connect?: VendorWhereUniqueInput
  }

  export type OrderItemCreateNestedManyWithoutListingInput = {
    create?: XOR<OrderItemCreateWithoutListingInput, OrderItemUncheckedCreateWithoutListingInput> | OrderItemCreateWithoutListingInput[] | OrderItemUncheckedCreateWithoutListingInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutListingInput | OrderItemCreateOrConnectWithoutListingInput[]
    createMany?: OrderItemCreateManyListingInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type OrderItemUncheckedCreateNestedManyWithoutListingInput = {
    create?: XOR<OrderItemCreateWithoutListingInput, OrderItemUncheckedCreateWithoutListingInput> | OrderItemCreateWithoutListingInput[] | OrderItemUncheckedCreateWithoutListingInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutListingInput | OrderItemCreateOrConnectWithoutListingInput[]
    createMany?: OrderItemCreateManyListingInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type EnumListingTypeFieldUpdateOperationsInput = {
    set?: $Enums.ListingType
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ListingUpdateimagesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type VendorUpdateOneRequiredWithoutListingsNestedInput = {
    create?: XOR<VendorCreateWithoutListingsInput, VendorUncheckedCreateWithoutListingsInput>
    connectOrCreate?: VendorCreateOrConnectWithoutListingsInput
    upsert?: VendorUpsertWithoutListingsInput
    connect?: VendorWhereUniqueInput
    update?: XOR<XOR<VendorUpdateToOneWithWhereWithoutListingsInput, VendorUpdateWithoutListingsInput>, VendorUncheckedUpdateWithoutListingsInput>
  }

  export type OrderItemUpdateManyWithoutListingNestedInput = {
    create?: XOR<OrderItemCreateWithoutListingInput, OrderItemUncheckedCreateWithoutListingInput> | OrderItemCreateWithoutListingInput[] | OrderItemUncheckedCreateWithoutListingInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutListingInput | OrderItemCreateOrConnectWithoutListingInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutListingInput | OrderItemUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: OrderItemCreateManyListingInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutListingInput | OrderItemUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutListingInput | OrderItemUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type OrderItemUncheckedUpdateManyWithoutListingNestedInput = {
    create?: XOR<OrderItemCreateWithoutListingInput, OrderItemUncheckedCreateWithoutListingInput> | OrderItemCreateWithoutListingInput[] | OrderItemUncheckedCreateWithoutListingInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutListingInput | OrderItemCreateOrConnectWithoutListingInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutListingInput | OrderItemUpsertWithWhereUniqueWithoutListingInput[]
    createMany?: OrderItemCreateManyListingInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutListingInput | OrderItemUpdateWithWhereUniqueWithoutListingInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutListingInput | OrderItemUpdateManyWithWhereWithoutListingInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutOrdersInput = {
    create?: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrdersInput
    connect?: UserWhereUniqueInput
  }

  export type SubOrderCreateNestedManyWithoutOrderInput = {
    create?: XOR<SubOrderCreateWithoutOrderInput, SubOrderUncheckedCreateWithoutOrderInput> | SubOrderCreateWithoutOrderInput[] | SubOrderUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: SubOrderCreateOrConnectWithoutOrderInput | SubOrderCreateOrConnectWithoutOrderInput[]
    createMany?: SubOrderCreateManyOrderInputEnvelope
    connect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
  }

  export type SubOrderUncheckedCreateNestedManyWithoutOrderInput = {
    create?: XOR<SubOrderCreateWithoutOrderInput, SubOrderUncheckedCreateWithoutOrderInput> | SubOrderCreateWithoutOrderInput[] | SubOrderUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: SubOrderCreateOrConnectWithoutOrderInput | SubOrderCreateOrConnectWithoutOrderInput[]
    createMany?: SubOrderCreateManyOrderInputEnvelope
    connect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    connectOrCreate?: UserCreateOrConnectWithoutOrdersInput
    upsert?: UserUpsertWithoutOrdersInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutOrdersInput, UserUpdateWithoutOrdersInput>, UserUncheckedUpdateWithoutOrdersInput>
  }

  export type SubOrderUpdateManyWithoutOrderNestedInput = {
    create?: XOR<SubOrderCreateWithoutOrderInput, SubOrderUncheckedCreateWithoutOrderInput> | SubOrderCreateWithoutOrderInput[] | SubOrderUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: SubOrderCreateOrConnectWithoutOrderInput | SubOrderCreateOrConnectWithoutOrderInput[]
    upsert?: SubOrderUpsertWithWhereUniqueWithoutOrderInput | SubOrderUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: SubOrderCreateManyOrderInputEnvelope
    set?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    disconnect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    delete?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    connect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    update?: SubOrderUpdateWithWhereUniqueWithoutOrderInput | SubOrderUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: SubOrderUpdateManyWithWhereWithoutOrderInput | SubOrderUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: SubOrderScalarWhereInput | SubOrderScalarWhereInput[]
  }

  export type SubOrderUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: XOR<SubOrderCreateWithoutOrderInput, SubOrderUncheckedCreateWithoutOrderInput> | SubOrderCreateWithoutOrderInput[] | SubOrderUncheckedCreateWithoutOrderInput[]
    connectOrCreate?: SubOrderCreateOrConnectWithoutOrderInput | SubOrderCreateOrConnectWithoutOrderInput[]
    upsert?: SubOrderUpsertWithWhereUniqueWithoutOrderInput | SubOrderUpsertWithWhereUniqueWithoutOrderInput[]
    createMany?: SubOrderCreateManyOrderInputEnvelope
    set?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    disconnect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    delete?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    connect?: SubOrderWhereUniqueInput | SubOrderWhereUniqueInput[]
    update?: SubOrderUpdateWithWhereUniqueWithoutOrderInput | SubOrderUpdateWithWhereUniqueWithoutOrderInput[]
    updateMany?: SubOrderUpdateManyWithWhereWithoutOrderInput | SubOrderUpdateManyWithWhereWithoutOrderInput[]
    deleteMany?: SubOrderScalarWhereInput | SubOrderScalarWhereInput[]
  }

  export type OrderCreateNestedOneWithoutSubOrdersInput = {
    create?: XOR<OrderCreateWithoutSubOrdersInput, OrderUncheckedCreateWithoutSubOrdersInput>
    connectOrCreate?: OrderCreateOrConnectWithoutSubOrdersInput
    connect?: OrderWhereUniqueInput
  }

  export type VendorCreateNestedOneWithoutSubOrdersInput = {
    create?: XOR<VendorCreateWithoutSubOrdersInput, VendorUncheckedCreateWithoutSubOrdersInput>
    connectOrCreate?: VendorCreateOrConnectWithoutSubOrdersInput
    connect?: VendorWhereUniqueInput
  }

  export type OrderItemCreateNestedManyWithoutSubOrderInput = {
    create?: XOR<OrderItemCreateWithoutSubOrderInput, OrderItemUncheckedCreateWithoutSubOrderInput> | OrderItemCreateWithoutSubOrderInput[] | OrderItemUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutSubOrderInput | OrderItemCreateOrConnectWithoutSubOrderInput[]
    createMany?: OrderItemCreateManySubOrderInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type DisputeCreateNestedManyWithoutSubOrderInput = {
    create?: XOR<DisputeCreateWithoutSubOrderInput, DisputeUncheckedCreateWithoutSubOrderInput> | DisputeCreateWithoutSubOrderInput[] | DisputeUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: DisputeCreateOrConnectWithoutSubOrderInput | DisputeCreateOrConnectWithoutSubOrderInput[]
    createMany?: DisputeCreateManySubOrderInputEnvelope
    connect?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
  }

  export type WalletLedgerCreateNestedManyWithoutSubOrderInput = {
    create?: XOR<WalletLedgerCreateWithoutSubOrderInput, WalletLedgerUncheckedCreateWithoutSubOrderInput> | WalletLedgerCreateWithoutSubOrderInput[] | WalletLedgerUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: WalletLedgerCreateOrConnectWithoutSubOrderInput | WalletLedgerCreateOrConnectWithoutSubOrderInput[]
    createMany?: WalletLedgerCreateManySubOrderInputEnvelope
    connect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
  }

  export type OrderItemUncheckedCreateNestedManyWithoutSubOrderInput = {
    create?: XOR<OrderItemCreateWithoutSubOrderInput, OrderItemUncheckedCreateWithoutSubOrderInput> | OrderItemCreateWithoutSubOrderInput[] | OrderItemUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutSubOrderInput | OrderItemCreateOrConnectWithoutSubOrderInput[]
    createMany?: OrderItemCreateManySubOrderInputEnvelope
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
  }

  export type DisputeUncheckedCreateNestedManyWithoutSubOrderInput = {
    create?: XOR<DisputeCreateWithoutSubOrderInput, DisputeUncheckedCreateWithoutSubOrderInput> | DisputeCreateWithoutSubOrderInput[] | DisputeUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: DisputeCreateOrConnectWithoutSubOrderInput | DisputeCreateOrConnectWithoutSubOrderInput[]
    createMany?: DisputeCreateManySubOrderInputEnvelope
    connect?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
  }

  export type WalletLedgerUncheckedCreateNestedManyWithoutSubOrderInput = {
    create?: XOR<WalletLedgerCreateWithoutSubOrderInput, WalletLedgerUncheckedCreateWithoutSubOrderInput> | WalletLedgerCreateWithoutSubOrderInput[] | WalletLedgerUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: WalletLedgerCreateOrConnectWithoutSubOrderInput | WalletLedgerCreateOrConnectWithoutSubOrderInput[]
    createMany?: WalletLedgerCreateManySubOrderInputEnvelope
    connect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
  }

  export type EnumOrderStatusFieldUpdateOperationsInput = {
    set?: $Enums.OrderStatus
  }

  export type EnumEscrowStatusFieldUpdateOperationsInput = {
    set?: $Enums.EscrowStatus
  }

  export type OrderUpdateOneRequiredWithoutSubOrdersNestedInput = {
    create?: XOR<OrderCreateWithoutSubOrdersInput, OrderUncheckedCreateWithoutSubOrdersInput>
    connectOrCreate?: OrderCreateOrConnectWithoutSubOrdersInput
    upsert?: OrderUpsertWithoutSubOrdersInput
    connect?: OrderWhereUniqueInput
    update?: XOR<XOR<OrderUpdateToOneWithWhereWithoutSubOrdersInput, OrderUpdateWithoutSubOrdersInput>, OrderUncheckedUpdateWithoutSubOrdersInput>
  }

  export type VendorUpdateOneRequiredWithoutSubOrdersNestedInput = {
    create?: XOR<VendorCreateWithoutSubOrdersInput, VendorUncheckedCreateWithoutSubOrdersInput>
    connectOrCreate?: VendorCreateOrConnectWithoutSubOrdersInput
    upsert?: VendorUpsertWithoutSubOrdersInput
    connect?: VendorWhereUniqueInput
    update?: XOR<XOR<VendorUpdateToOneWithWhereWithoutSubOrdersInput, VendorUpdateWithoutSubOrdersInput>, VendorUncheckedUpdateWithoutSubOrdersInput>
  }

  export type OrderItemUpdateManyWithoutSubOrderNestedInput = {
    create?: XOR<OrderItemCreateWithoutSubOrderInput, OrderItemUncheckedCreateWithoutSubOrderInput> | OrderItemCreateWithoutSubOrderInput[] | OrderItemUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutSubOrderInput | OrderItemCreateOrConnectWithoutSubOrderInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutSubOrderInput | OrderItemUpsertWithWhereUniqueWithoutSubOrderInput[]
    createMany?: OrderItemCreateManySubOrderInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutSubOrderInput | OrderItemUpdateWithWhereUniqueWithoutSubOrderInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutSubOrderInput | OrderItemUpdateManyWithWhereWithoutSubOrderInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type DisputeUpdateManyWithoutSubOrderNestedInput = {
    create?: XOR<DisputeCreateWithoutSubOrderInput, DisputeUncheckedCreateWithoutSubOrderInput> | DisputeCreateWithoutSubOrderInput[] | DisputeUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: DisputeCreateOrConnectWithoutSubOrderInput | DisputeCreateOrConnectWithoutSubOrderInput[]
    upsert?: DisputeUpsertWithWhereUniqueWithoutSubOrderInput | DisputeUpsertWithWhereUniqueWithoutSubOrderInput[]
    createMany?: DisputeCreateManySubOrderInputEnvelope
    set?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
    disconnect?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
    delete?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
    connect?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
    update?: DisputeUpdateWithWhereUniqueWithoutSubOrderInput | DisputeUpdateWithWhereUniqueWithoutSubOrderInput[]
    updateMany?: DisputeUpdateManyWithWhereWithoutSubOrderInput | DisputeUpdateManyWithWhereWithoutSubOrderInput[]
    deleteMany?: DisputeScalarWhereInput | DisputeScalarWhereInput[]
  }

  export type WalletLedgerUpdateManyWithoutSubOrderNestedInput = {
    create?: XOR<WalletLedgerCreateWithoutSubOrderInput, WalletLedgerUncheckedCreateWithoutSubOrderInput> | WalletLedgerCreateWithoutSubOrderInput[] | WalletLedgerUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: WalletLedgerCreateOrConnectWithoutSubOrderInput | WalletLedgerCreateOrConnectWithoutSubOrderInput[]
    upsert?: WalletLedgerUpsertWithWhereUniqueWithoutSubOrderInput | WalletLedgerUpsertWithWhereUniqueWithoutSubOrderInput[]
    createMany?: WalletLedgerCreateManySubOrderInputEnvelope
    set?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    disconnect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    delete?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    connect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    update?: WalletLedgerUpdateWithWhereUniqueWithoutSubOrderInput | WalletLedgerUpdateWithWhereUniqueWithoutSubOrderInput[]
    updateMany?: WalletLedgerUpdateManyWithWhereWithoutSubOrderInput | WalletLedgerUpdateManyWithWhereWithoutSubOrderInput[]
    deleteMany?: WalletLedgerScalarWhereInput | WalletLedgerScalarWhereInput[]
  }

  export type OrderItemUncheckedUpdateManyWithoutSubOrderNestedInput = {
    create?: XOR<OrderItemCreateWithoutSubOrderInput, OrderItemUncheckedCreateWithoutSubOrderInput> | OrderItemCreateWithoutSubOrderInput[] | OrderItemUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: OrderItemCreateOrConnectWithoutSubOrderInput | OrderItemCreateOrConnectWithoutSubOrderInput[]
    upsert?: OrderItemUpsertWithWhereUniqueWithoutSubOrderInput | OrderItemUpsertWithWhereUniqueWithoutSubOrderInput[]
    createMany?: OrderItemCreateManySubOrderInputEnvelope
    set?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    disconnect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    delete?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    connect?: OrderItemWhereUniqueInput | OrderItemWhereUniqueInput[]
    update?: OrderItemUpdateWithWhereUniqueWithoutSubOrderInput | OrderItemUpdateWithWhereUniqueWithoutSubOrderInput[]
    updateMany?: OrderItemUpdateManyWithWhereWithoutSubOrderInput | OrderItemUpdateManyWithWhereWithoutSubOrderInput[]
    deleteMany?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
  }

  export type DisputeUncheckedUpdateManyWithoutSubOrderNestedInput = {
    create?: XOR<DisputeCreateWithoutSubOrderInput, DisputeUncheckedCreateWithoutSubOrderInput> | DisputeCreateWithoutSubOrderInput[] | DisputeUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: DisputeCreateOrConnectWithoutSubOrderInput | DisputeCreateOrConnectWithoutSubOrderInput[]
    upsert?: DisputeUpsertWithWhereUniqueWithoutSubOrderInput | DisputeUpsertWithWhereUniqueWithoutSubOrderInput[]
    createMany?: DisputeCreateManySubOrderInputEnvelope
    set?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
    disconnect?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
    delete?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
    connect?: DisputeWhereUniqueInput | DisputeWhereUniqueInput[]
    update?: DisputeUpdateWithWhereUniqueWithoutSubOrderInput | DisputeUpdateWithWhereUniqueWithoutSubOrderInput[]
    updateMany?: DisputeUpdateManyWithWhereWithoutSubOrderInput | DisputeUpdateManyWithWhereWithoutSubOrderInput[]
    deleteMany?: DisputeScalarWhereInput | DisputeScalarWhereInput[]
  }

  export type WalletLedgerUncheckedUpdateManyWithoutSubOrderNestedInput = {
    create?: XOR<WalletLedgerCreateWithoutSubOrderInput, WalletLedgerUncheckedCreateWithoutSubOrderInput> | WalletLedgerCreateWithoutSubOrderInput[] | WalletLedgerUncheckedCreateWithoutSubOrderInput[]
    connectOrCreate?: WalletLedgerCreateOrConnectWithoutSubOrderInput | WalletLedgerCreateOrConnectWithoutSubOrderInput[]
    upsert?: WalletLedgerUpsertWithWhereUniqueWithoutSubOrderInput | WalletLedgerUpsertWithWhereUniqueWithoutSubOrderInput[]
    createMany?: WalletLedgerCreateManySubOrderInputEnvelope
    set?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    disconnect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    delete?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    connect?: WalletLedgerWhereUniqueInput | WalletLedgerWhereUniqueInput[]
    update?: WalletLedgerUpdateWithWhereUniqueWithoutSubOrderInput | WalletLedgerUpdateWithWhereUniqueWithoutSubOrderInput[]
    updateMany?: WalletLedgerUpdateManyWithWhereWithoutSubOrderInput | WalletLedgerUpdateManyWithWhereWithoutSubOrderInput[]
    deleteMany?: WalletLedgerScalarWhereInput | WalletLedgerScalarWhereInput[]
  }

  export type SubOrderCreateNestedOneWithoutItemsInput = {
    create?: XOR<SubOrderCreateWithoutItemsInput, SubOrderUncheckedCreateWithoutItemsInput>
    connectOrCreate?: SubOrderCreateOrConnectWithoutItemsInput
    connect?: SubOrderWhereUniqueInput
  }

  export type ListingCreateNestedOneWithoutOrderItemsInput = {
    create?: XOR<ListingCreateWithoutOrderItemsInput, ListingUncheckedCreateWithoutOrderItemsInput>
    connectOrCreate?: ListingCreateOrConnectWithoutOrderItemsInput
    connect?: ListingWhereUniqueInput
  }

  export type EnumFulfillmentTypeFieldUpdateOperationsInput = {
    set?: $Enums.FulfillmentType
  }

  export type SubOrderUpdateOneRequiredWithoutItemsNestedInput = {
    create?: XOR<SubOrderCreateWithoutItemsInput, SubOrderUncheckedCreateWithoutItemsInput>
    connectOrCreate?: SubOrderCreateOrConnectWithoutItemsInput
    upsert?: SubOrderUpsertWithoutItemsInput
    connect?: SubOrderWhereUniqueInput
    update?: XOR<XOR<SubOrderUpdateToOneWithWhereWithoutItemsInput, SubOrderUpdateWithoutItemsInput>, SubOrderUncheckedUpdateWithoutItemsInput>
  }

  export type ListingUpdateOneRequiredWithoutOrderItemsNestedInput = {
    create?: XOR<ListingCreateWithoutOrderItemsInput, ListingUncheckedCreateWithoutOrderItemsInput>
    connectOrCreate?: ListingCreateOrConnectWithoutOrderItemsInput
    upsert?: ListingUpsertWithoutOrderItemsInput
    connect?: ListingWhereUniqueInput
    update?: XOR<XOR<ListingUpdateToOneWithWhereWithoutOrderItemsInput, ListingUpdateWithoutOrderItemsInput>, ListingUncheckedUpdateWithoutOrderItemsInput>
  }

  export type VendorCreateNestedOneWithoutLedgerEntriesInput = {
    create?: XOR<VendorCreateWithoutLedgerEntriesInput, VendorUncheckedCreateWithoutLedgerEntriesInput>
    connectOrCreate?: VendorCreateOrConnectWithoutLedgerEntriesInput
    connect?: VendorWhereUniqueInput
  }

  export type SubOrderCreateNestedOneWithoutLedgerEntriesInput = {
    create?: XOR<SubOrderCreateWithoutLedgerEntriesInput, SubOrderUncheckedCreateWithoutLedgerEntriesInput>
    connectOrCreate?: SubOrderCreateOrConnectWithoutLedgerEntriesInput
    connect?: SubOrderWhereUniqueInput
  }

  export type EnumLedgerEntryTypeFieldUpdateOperationsInput = {
    set?: $Enums.LedgerEntryType
  }

  export type VendorUpdateOneRequiredWithoutLedgerEntriesNestedInput = {
    create?: XOR<VendorCreateWithoutLedgerEntriesInput, VendorUncheckedCreateWithoutLedgerEntriesInput>
    connectOrCreate?: VendorCreateOrConnectWithoutLedgerEntriesInput
    upsert?: VendorUpsertWithoutLedgerEntriesInput
    connect?: VendorWhereUniqueInput
    update?: XOR<XOR<VendorUpdateToOneWithWhereWithoutLedgerEntriesInput, VendorUpdateWithoutLedgerEntriesInput>, VendorUncheckedUpdateWithoutLedgerEntriesInput>
  }

  export type SubOrderUpdateOneWithoutLedgerEntriesNestedInput = {
    create?: XOR<SubOrderCreateWithoutLedgerEntriesInput, SubOrderUncheckedCreateWithoutLedgerEntriesInput>
    connectOrCreate?: SubOrderCreateOrConnectWithoutLedgerEntriesInput
    upsert?: SubOrderUpsertWithoutLedgerEntriesInput
    disconnect?: SubOrderWhereInput | boolean
    delete?: SubOrderWhereInput | boolean
    connect?: SubOrderWhereUniqueInput
    update?: XOR<XOR<SubOrderUpdateToOneWithWhereWithoutLedgerEntriesInput, SubOrderUpdateWithoutLedgerEntriesInput>, SubOrderUncheckedUpdateWithoutLedgerEntriesInput>
  }

  export type SubOrderCreateNestedOneWithoutDisputesInput = {
    create?: XOR<SubOrderCreateWithoutDisputesInput, SubOrderUncheckedCreateWithoutDisputesInput>
    connectOrCreate?: SubOrderCreateOrConnectWithoutDisputesInput
    connect?: SubOrderWhereUniqueInput
  }

  export type SubOrderUpdateOneRequiredWithoutDisputesNestedInput = {
    create?: XOR<SubOrderCreateWithoutDisputesInput, SubOrderUncheckedCreateWithoutDisputesInput>
    connectOrCreate?: SubOrderCreateOrConnectWithoutDisputesInput
    upsert?: SubOrderUpsertWithoutDisputesInput
    connect?: SubOrderWhereUniqueInput
    update?: XOR<XOR<SubOrderUpdateToOneWithWhereWithoutDisputesInput, SubOrderUpdateWithoutDisputesInput>, SubOrderUncheckedUpdateWithoutDisputesInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedEnumListingTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ListingType | EnumListingTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ListingType[] | ListEnumListingTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ListingType[] | ListEnumListingTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumListingTypeFilter<$PrismaModel> | $Enums.ListingType
  }

  export type NestedEnumListingTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ListingType | EnumListingTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ListingType[] | ListEnumListingTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ListingType[] | ListEnumListingTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumListingTypeWithAggregatesFilter<$PrismaModel> | $Enums.ListingType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumListingTypeFilter<$PrismaModel>
    _max?: NestedEnumListingTypeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumOrderStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusFilter<$PrismaModel> | $Enums.OrderStatus
  }

  export type NestedEnumEscrowStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EscrowStatus | EnumEscrowStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EscrowStatus[] | ListEnumEscrowStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EscrowStatus[] | ListEnumEscrowStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEscrowStatusFilter<$PrismaModel> | $Enums.EscrowStatus
  }

  export type NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OrderStatus | EnumOrderStatusFieldRefInput<$PrismaModel>
    in?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.OrderStatus[] | ListEnumOrderStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumOrderStatusWithAggregatesFilter<$PrismaModel> | $Enums.OrderStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOrderStatusFilter<$PrismaModel>
    _max?: NestedEnumOrderStatusFilter<$PrismaModel>
  }

  export type NestedEnumEscrowStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EscrowStatus | EnumEscrowStatusFieldRefInput<$PrismaModel>
    in?: $Enums.EscrowStatus[] | ListEnumEscrowStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.EscrowStatus[] | ListEnumEscrowStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumEscrowStatusWithAggregatesFilter<$PrismaModel> | $Enums.EscrowStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEscrowStatusFilter<$PrismaModel>
    _max?: NestedEnumEscrowStatusFilter<$PrismaModel>
  }

  export type NestedEnumFulfillmentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.FulfillmentType | EnumFulfillmentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.FulfillmentType[] | ListEnumFulfillmentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.FulfillmentType[] | ListEnumFulfillmentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumFulfillmentTypeFilter<$PrismaModel> | $Enums.FulfillmentType
  }

  export type NestedEnumFulfillmentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FulfillmentType | EnumFulfillmentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.FulfillmentType[] | ListEnumFulfillmentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.FulfillmentType[] | ListEnumFulfillmentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumFulfillmentTypeWithAggregatesFilter<$PrismaModel> | $Enums.FulfillmentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumFulfillmentTypeFilter<$PrismaModel>
    _max?: NestedEnumFulfillmentTypeFilter<$PrismaModel>
  }

  export type NestedEnumLedgerEntryTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.LedgerEntryType | EnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LedgerEntryType[] | ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LedgerEntryType[] | ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLedgerEntryTypeFilter<$PrismaModel> | $Enums.LedgerEntryType
  }

  export type NestedEnumLedgerEntryTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LedgerEntryType | EnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    in?: $Enums.LedgerEntryType[] | ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.LedgerEntryType[] | ListEnumLedgerEntryTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumLedgerEntryTypeWithAggregatesFilter<$PrismaModel> | $Enums.LedgerEntryType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumLedgerEntryTypeFilter<$PrismaModel>
    _max?: NestedEnumLedgerEntryTypeFilter<$PrismaModel>
  }

  export type VendorCreateWithoutUserInput = {
    id?: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    listings?: ListingCreateNestedManyWithoutVendorInput
    subOrders?: SubOrderCreateNestedManyWithoutVendorInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutVendorInput
  }

  export type VendorUncheckedCreateWithoutUserInput = {
    id?: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    listings?: ListingUncheckedCreateNestedManyWithoutVendorInput
    subOrders?: SubOrderUncheckedCreateNestedManyWithoutVendorInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutVendorInput
  }

  export type VendorCreateOrConnectWithoutUserInput = {
    where: VendorWhereUniqueInput
    create: XOR<VendorCreateWithoutUserInput, VendorUncheckedCreateWithoutUserInput>
  }

  export type OrderCreateWithoutBuyerInput = {
    id?: string
    orderNumber: string
    customerName?: string | null
    customerEmail: string
    customerPhone?: string | null
    deliveryAddress?: string | null
    deliveryCity?: string | null
    deliveryState?: string | null
    totalAmountKobo: bigint | number
    currency?: string
    paystackRef: string
    paystackAccess?: string | null
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    subOrders?: SubOrderCreateNestedManyWithoutOrderInput
  }

  export type OrderUncheckedCreateWithoutBuyerInput = {
    id?: string
    orderNumber: string
    customerName?: string | null
    customerEmail: string
    customerPhone?: string | null
    deliveryAddress?: string | null
    deliveryCity?: string | null
    deliveryState?: string | null
    totalAmountKobo: bigint | number
    currency?: string
    paystackRef: string
    paystackAccess?: string | null
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    subOrders?: SubOrderUncheckedCreateNestedManyWithoutOrderInput
  }

  export type OrderCreateOrConnectWithoutBuyerInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutBuyerInput, OrderUncheckedCreateWithoutBuyerInput>
  }

  export type OrderCreateManyBuyerInputEnvelope = {
    data: OrderCreateManyBuyerInput | OrderCreateManyBuyerInput[]
    skipDuplicates?: boolean
  }

  export type VendorUpsertWithoutUserInput = {
    update: XOR<VendorUpdateWithoutUserInput, VendorUncheckedUpdateWithoutUserInput>
    create: XOR<VendorCreateWithoutUserInput, VendorUncheckedCreateWithoutUserInput>
    where?: VendorWhereInput
  }

  export type VendorUpdateToOneWithWhereWithoutUserInput = {
    where?: VendorWhereInput
    data: XOR<VendorUpdateWithoutUserInput, VendorUncheckedUpdateWithoutUserInput>
  }

  export type VendorUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    listings?: ListingUpdateManyWithoutVendorNestedInput
    subOrders?: SubOrderUpdateManyWithoutVendorNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutVendorNestedInput
  }

  export type VendorUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    listings?: ListingUncheckedUpdateManyWithoutVendorNestedInput
    subOrders?: SubOrderUncheckedUpdateManyWithoutVendorNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutVendorNestedInput
  }

  export type OrderUpsertWithWhereUniqueWithoutBuyerInput = {
    where: OrderWhereUniqueInput
    update: XOR<OrderUpdateWithoutBuyerInput, OrderUncheckedUpdateWithoutBuyerInput>
    create: XOR<OrderCreateWithoutBuyerInput, OrderUncheckedCreateWithoutBuyerInput>
  }

  export type OrderUpdateWithWhereUniqueWithoutBuyerInput = {
    where: OrderWhereUniqueInput
    data: XOR<OrderUpdateWithoutBuyerInput, OrderUncheckedUpdateWithoutBuyerInput>
  }

  export type OrderUpdateManyWithWhereWithoutBuyerInput = {
    where: OrderScalarWhereInput
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyWithoutBuyerInput>
  }

  export type OrderScalarWhereInput = {
    AND?: OrderScalarWhereInput | OrderScalarWhereInput[]
    OR?: OrderScalarWhereInput[]
    NOT?: OrderScalarWhereInput | OrderScalarWhereInput[]
    id?: StringFilter<"Order"> | string
    orderNumber?: StringFilter<"Order"> | string
    buyerId?: StringFilter<"Order"> | string
    customerName?: StringNullableFilter<"Order"> | string | null
    customerEmail?: StringFilter<"Order"> | string
    customerPhone?: StringNullableFilter<"Order"> | string | null
    deliveryAddress?: StringNullableFilter<"Order"> | string | null
    deliveryCity?: StringNullableFilter<"Order"> | string | null
    deliveryState?: StringNullableFilter<"Order"> | string | null
    totalAmountKobo?: BigIntFilter<"Order"> | bigint | number
    currency?: StringFilter<"Order"> | string
    paystackRef?: StringFilter<"Order"> | string
    paystackAccess?: StringNullableFilter<"Order"> | string | null
    isPaid?: BoolFilter<"Order"> | boolean
    paidAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
    updatedAt?: DateTimeFilter<"Order"> | Date | string
  }

  export type UserCreateWithoutVendorProfileInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    orders?: OrderCreateNestedManyWithoutBuyerInput
  }

  export type UserUncheckedCreateWithoutVendorProfileInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    orders?: OrderUncheckedCreateNestedManyWithoutBuyerInput
  }

  export type UserCreateOrConnectWithoutVendorProfileInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutVendorProfileInput, UserUncheckedCreateWithoutVendorProfileInput>
  }

  export type ListingCreateWithoutVendorInput = {
    id?: string
    type?: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint | number
    currency?: string
    stock?: number | null
    durationMinutes?: number | null
    locationLabel?: string | null
    images?: ListingCreateimagesInput | string[]
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    orderItems?: OrderItemCreateNestedManyWithoutListingInput
  }

  export type ListingUncheckedCreateWithoutVendorInput = {
    id?: string
    type?: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint | number
    currency?: string
    stock?: number | null
    durationMinutes?: number | null
    locationLabel?: string | null
    images?: ListingCreateimagesInput | string[]
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    orderItems?: OrderItemUncheckedCreateNestedManyWithoutListingInput
  }

  export type ListingCreateOrConnectWithoutVendorInput = {
    where: ListingWhereUniqueInput
    create: XOR<ListingCreateWithoutVendorInput, ListingUncheckedCreateWithoutVendorInput>
  }

  export type ListingCreateManyVendorInputEnvelope = {
    data: ListingCreateManyVendorInput | ListingCreateManyVendorInput[]
    skipDuplicates?: boolean
  }

  export type SubOrderCreateWithoutVendorInput = {
    id?: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    order: OrderCreateNestedOneWithoutSubOrdersInput
    items?: OrderItemCreateNestedManyWithoutSubOrderInput
    disputes?: DisputeCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderUncheckedCreateWithoutVendorInput = {
    id?: string
    orderId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutSubOrderInput
    disputes?: DisputeUncheckedCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderCreateOrConnectWithoutVendorInput = {
    where: SubOrderWhereUniqueInput
    create: XOR<SubOrderCreateWithoutVendorInput, SubOrderUncheckedCreateWithoutVendorInput>
  }

  export type SubOrderCreateManyVendorInputEnvelope = {
    data: SubOrderCreateManyVendorInput | SubOrderCreateManyVendorInput[]
    skipDuplicates?: boolean
  }

  export type WalletLedgerCreateWithoutVendorInput = {
    id?: string
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
    subOrder?: SubOrderCreateNestedOneWithoutLedgerEntriesInput
  }

  export type WalletLedgerUncheckedCreateWithoutVendorInput = {
    id?: string
    subOrderId?: string | null
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
  }

  export type WalletLedgerCreateOrConnectWithoutVendorInput = {
    where: WalletLedgerWhereUniqueInput
    create: XOR<WalletLedgerCreateWithoutVendorInput, WalletLedgerUncheckedCreateWithoutVendorInput>
  }

  export type WalletLedgerCreateManyVendorInputEnvelope = {
    data: WalletLedgerCreateManyVendorInput | WalletLedgerCreateManyVendorInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutVendorProfileInput = {
    update: XOR<UserUpdateWithoutVendorProfileInput, UserUncheckedUpdateWithoutVendorProfileInput>
    create: XOR<UserCreateWithoutVendorProfileInput, UserUncheckedCreateWithoutVendorProfileInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutVendorProfileInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutVendorProfileInput, UserUncheckedUpdateWithoutVendorProfileInput>
  }

  export type UserUpdateWithoutVendorProfileInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: OrderUpdateManyWithoutBuyerNestedInput
  }

  export type UserUncheckedUpdateWithoutVendorProfileInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orders?: OrderUncheckedUpdateManyWithoutBuyerNestedInput
  }

  export type ListingUpsertWithWhereUniqueWithoutVendorInput = {
    where: ListingWhereUniqueInput
    update: XOR<ListingUpdateWithoutVendorInput, ListingUncheckedUpdateWithoutVendorInput>
    create: XOR<ListingCreateWithoutVendorInput, ListingUncheckedCreateWithoutVendorInput>
  }

  export type ListingUpdateWithWhereUniqueWithoutVendorInput = {
    where: ListingWhereUniqueInput
    data: XOR<ListingUpdateWithoutVendorInput, ListingUncheckedUpdateWithoutVendorInput>
  }

  export type ListingUpdateManyWithWhereWithoutVendorInput = {
    where: ListingScalarWhereInput
    data: XOR<ListingUpdateManyMutationInput, ListingUncheckedUpdateManyWithoutVendorInput>
  }

  export type ListingScalarWhereInput = {
    AND?: ListingScalarWhereInput | ListingScalarWhereInput[]
    OR?: ListingScalarWhereInput[]
    NOT?: ListingScalarWhereInput | ListingScalarWhereInput[]
    id?: StringFilter<"Listing"> | string
    vendorId?: StringFilter<"Listing"> | string
    type?: EnumListingTypeFilter<"Listing"> | $Enums.ListingType
    title?: StringFilter<"Listing"> | string
    slug?: StringFilter<"Listing"> | string
    description?: StringFilter<"Listing"> | string
    category?: StringFilter<"Listing"> | string
    priceKobo?: BigIntFilter<"Listing"> | bigint | number
    currency?: StringFilter<"Listing"> | string
    stock?: IntNullableFilter<"Listing"> | number | null
    durationMinutes?: IntNullableFilter<"Listing"> | number | null
    locationLabel?: StringNullableFilter<"Listing"> | string | null
    images?: StringNullableListFilter<"Listing">
    isActive?: BoolFilter<"Listing"> | boolean
    createdAt?: DateTimeFilter<"Listing"> | Date | string
    updatedAt?: DateTimeFilter<"Listing"> | Date | string
  }

  export type SubOrderUpsertWithWhereUniqueWithoutVendorInput = {
    where: SubOrderWhereUniqueInput
    update: XOR<SubOrderUpdateWithoutVendorInput, SubOrderUncheckedUpdateWithoutVendorInput>
    create: XOR<SubOrderCreateWithoutVendorInput, SubOrderUncheckedCreateWithoutVendorInput>
  }

  export type SubOrderUpdateWithWhereUniqueWithoutVendorInput = {
    where: SubOrderWhereUniqueInput
    data: XOR<SubOrderUpdateWithoutVendorInput, SubOrderUncheckedUpdateWithoutVendorInput>
  }

  export type SubOrderUpdateManyWithWhereWithoutVendorInput = {
    where: SubOrderScalarWhereInput
    data: XOR<SubOrderUpdateManyMutationInput, SubOrderUncheckedUpdateManyWithoutVendorInput>
  }

  export type SubOrderScalarWhereInput = {
    AND?: SubOrderScalarWhereInput | SubOrderScalarWhereInput[]
    OR?: SubOrderScalarWhereInput[]
    NOT?: SubOrderScalarWhereInput | SubOrderScalarWhereInput[]
    id?: StringFilter<"SubOrder"> | string
    orderId?: StringFilter<"SubOrder"> | string
    vendorId?: StringFilter<"SubOrder"> | string
    subtotalKobo?: BigIntFilter<"SubOrder"> | bigint | number
    deliveryFeeKobo?: BigIntFilter<"SubOrder"> | bigint | number
    platformFeeKobo?: BigIntFilter<"SubOrder"> | bigint | number
    vendorPayoutKobo?: BigIntFilter<"SubOrder"> | bigint | number
    status?: EnumOrderStatusFilter<"SubOrder"> | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFilter<"SubOrder"> | $Enums.EscrowStatus
    bookingSlot?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    bookingNotes?: StringNullableFilter<"SubOrder"> | string | null
    deliveredAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    confirmedAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    releasedAt?: DateTimeNullableFilter<"SubOrder"> | Date | string | null
    createdAt?: DateTimeFilter<"SubOrder"> | Date | string
    updatedAt?: DateTimeFilter<"SubOrder"> | Date | string
  }

  export type WalletLedgerUpsertWithWhereUniqueWithoutVendorInput = {
    where: WalletLedgerWhereUniqueInput
    update: XOR<WalletLedgerUpdateWithoutVendorInput, WalletLedgerUncheckedUpdateWithoutVendorInput>
    create: XOR<WalletLedgerCreateWithoutVendorInput, WalletLedgerUncheckedCreateWithoutVendorInput>
  }

  export type WalletLedgerUpdateWithWhereUniqueWithoutVendorInput = {
    where: WalletLedgerWhereUniqueInput
    data: XOR<WalletLedgerUpdateWithoutVendorInput, WalletLedgerUncheckedUpdateWithoutVendorInput>
  }

  export type WalletLedgerUpdateManyWithWhereWithoutVendorInput = {
    where: WalletLedgerScalarWhereInput
    data: XOR<WalletLedgerUpdateManyMutationInput, WalletLedgerUncheckedUpdateManyWithoutVendorInput>
  }

  export type WalletLedgerScalarWhereInput = {
    AND?: WalletLedgerScalarWhereInput | WalletLedgerScalarWhereInput[]
    OR?: WalletLedgerScalarWhereInput[]
    NOT?: WalletLedgerScalarWhereInput | WalletLedgerScalarWhereInput[]
    id?: StringFilter<"WalletLedger"> | string
    vendorId?: StringFilter<"WalletLedger"> | string
    subOrderId?: StringNullableFilter<"WalletLedger"> | string | null
    type?: EnumLedgerEntryTypeFilter<"WalletLedger"> | $Enums.LedgerEntryType
    amountKobo?: BigIntFilter<"WalletLedger"> | bigint | number
    description?: StringFilter<"WalletLedger"> | string
    reference?: StringNullableFilter<"WalletLedger"> | string | null
    createdAt?: DateTimeFilter<"WalletLedger"> | Date | string
  }

  export type VendorCreateWithoutListingsInput = {
    id?: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutVendorProfileInput
    subOrders?: SubOrderCreateNestedManyWithoutVendorInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutVendorInput
  }

  export type VendorUncheckedCreateWithoutListingsInput = {
    id?: string
    userId: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    subOrders?: SubOrderUncheckedCreateNestedManyWithoutVendorInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutVendorInput
  }

  export type VendorCreateOrConnectWithoutListingsInput = {
    where: VendorWhereUniqueInput
    create: XOR<VendorCreateWithoutListingsInput, VendorUncheckedCreateWithoutListingsInput>
  }

  export type OrderItemCreateWithoutListingInput = {
    id?: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
    subOrder: SubOrderCreateNestedOneWithoutItemsInput
  }

  export type OrderItemUncheckedCreateWithoutListingInput = {
    id?: string
    subOrderId: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
  }

  export type OrderItemCreateOrConnectWithoutListingInput = {
    where: OrderItemWhereUniqueInput
    create: XOR<OrderItemCreateWithoutListingInput, OrderItemUncheckedCreateWithoutListingInput>
  }

  export type OrderItemCreateManyListingInputEnvelope = {
    data: OrderItemCreateManyListingInput | OrderItemCreateManyListingInput[]
    skipDuplicates?: boolean
  }

  export type VendorUpsertWithoutListingsInput = {
    update: XOR<VendorUpdateWithoutListingsInput, VendorUncheckedUpdateWithoutListingsInput>
    create: XOR<VendorCreateWithoutListingsInput, VendorUncheckedCreateWithoutListingsInput>
    where?: VendorWhereInput
  }

  export type VendorUpdateToOneWithWhereWithoutListingsInput = {
    where?: VendorWhereInput
    data: XOR<VendorUpdateWithoutListingsInput, VendorUncheckedUpdateWithoutListingsInput>
  }

  export type VendorUpdateWithoutListingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutVendorProfileNestedInput
    subOrders?: SubOrderUpdateManyWithoutVendorNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutVendorNestedInput
  }

  export type VendorUncheckedUpdateWithoutListingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subOrders?: SubOrderUncheckedUpdateManyWithoutVendorNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutVendorNestedInput
  }

  export type OrderItemUpsertWithWhereUniqueWithoutListingInput = {
    where: OrderItemWhereUniqueInput
    update: XOR<OrderItemUpdateWithoutListingInput, OrderItemUncheckedUpdateWithoutListingInput>
    create: XOR<OrderItemCreateWithoutListingInput, OrderItemUncheckedCreateWithoutListingInput>
  }

  export type OrderItemUpdateWithWhereUniqueWithoutListingInput = {
    where: OrderItemWhereUniqueInput
    data: XOR<OrderItemUpdateWithoutListingInput, OrderItemUncheckedUpdateWithoutListingInput>
  }

  export type OrderItemUpdateManyWithWhereWithoutListingInput = {
    where: OrderItemScalarWhereInput
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyWithoutListingInput>
  }

  export type OrderItemScalarWhereInput = {
    AND?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
    OR?: OrderItemScalarWhereInput[]
    NOT?: OrderItemScalarWhereInput | OrderItemScalarWhereInput[]
    id?: StringFilter<"OrderItem"> | string
    subOrderId?: StringFilter<"OrderItem"> | string
    listingId?: StringFilter<"OrderItem"> | string
    titleSnapshot?: StringFilter<"OrderItem"> | string
    unitPriceKobo?: BigIntFilter<"OrderItem"> | bigint | number
    quantity?: IntFilter<"OrderItem"> | number
    fulfillment?: EnumFulfillmentTypeFilter<"OrderItem"> | $Enums.FulfillmentType
  }

  export type UserCreateWithoutOrdersInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    vendorProfile?: VendorCreateNestedOneWithoutUserInput
  }

  export type UserUncheckedCreateWithoutOrdersInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    vendorProfile?: VendorUncheckedCreateNestedOneWithoutUserInput
  }

  export type UserCreateOrConnectWithoutOrdersInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
  }

  export type SubOrderCreateWithoutOrderInput = {
    id?: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    vendor: VendorCreateNestedOneWithoutSubOrdersInput
    items?: OrderItemCreateNestedManyWithoutSubOrderInput
    disputes?: DisputeCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderUncheckedCreateWithoutOrderInput = {
    id?: string
    vendorId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutSubOrderInput
    disputes?: DisputeUncheckedCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderCreateOrConnectWithoutOrderInput = {
    where: SubOrderWhereUniqueInput
    create: XOR<SubOrderCreateWithoutOrderInput, SubOrderUncheckedCreateWithoutOrderInput>
  }

  export type SubOrderCreateManyOrderInputEnvelope = {
    data: SubOrderCreateManyOrderInput | SubOrderCreateManyOrderInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutOrdersInput = {
    update: XOR<UserUpdateWithoutOrdersInput, UserUncheckedUpdateWithoutOrdersInput>
    create: XOR<UserCreateWithoutOrdersInput, UserUncheckedCreateWithoutOrdersInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutOrdersInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutOrdersInput, UserUncheckedUpdateWithoutOrdersInput>
  }

  export type UserUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendorProfile?: VendorUpdateOneWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendorProfile?: VendorUncheckedUpdateOneWithoutUserNestedInput
  }

  export type SubOrderUpsertWithWhereUniqueWithoutOrderInput = {
    where: SubOrderWhereUniqueInput
    update: XOR<SubOrderUpdateWithoutOrderInput, SubOrderUncheckedUpdateWithoutOrderInput>
    create: XOR<SubOrderCreateWithoutOrderInput, SubOrderUncheckedCreateWithoutOrderInput>
  }

  export type SubOrderUpdateWithWhereUniqueWithoutOrderInput = {
    where: SubOrderWhereUniqueInput
    data: XOR<SubOrderUpdateWithoutOrderInput, SubOrderUncheckedUpdateWithoutOrderInput>
  }

  export type SubOrderUpdateManyWithWhereWithoutOrderInput = {
    where: SubOrderScalarWhereInput
    data: XOR<SubOrderUpdateManyMutationInput, SubOrderUncheckedUpdateManyWithoutOrderInput>
  }

  export type OrderCreateWithoutSubOrdersInput = {
    id?: string
    orderNumber: string
    customerName?: string | null
    customerEmail: string
    customerPhone?: string | null
    deliveryAddress?: string | null
    deliveryCity?: string | null
    deliveryState?: string | null
    totalAmountKobo: bigint | number
    currency?: string
    paystackRef: string
    paystackAccess?: string | null
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    buyer: UserCreateNestedOneWithoutOrdersInput
  }

  export type OrderUncheckedCreateWithoutSubOrdersInput = {
    id?: string
    orderNumber: string
    buyerId: string
    customerName?: string | null
    customerEmail: string
    customerPhone?: string | null
    deliveryAddress?: string | null
    deliveryCity?: string | null
    deliveryState?: string | null
    totalAmountKobo: bigint | number
    currency?: string
    paystackRef: string
    paystackAccess?: string | null
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrderCreateOrConnectWithoutSubOrdersInput = {
    where: OrderWhereUniqueInput
    create: XOR<OrderCreateWithoutSubOrdersInput, OrderUncheckedCreateWithoutSubOrdersInput>
  }

  export type VendorCreateWithoutSubOrdersInput = {
    id?: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutVendorProfileInput
    listings?: ListingCreateNestedManyWithoutVendorInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutVendorInput
  }

  export type VendorUncheckedCreateWithoutSubOrdersInput = {
    id?: string
    userId: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    listings?: ListingUncheckedCreateNestedManyWithoutVendorInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutVendorInput
  }

  export type VendorCreateOrConnectWithoutSubOrdersInput = {
    where: VendorWhereUniqueInput
    create: XOR<VendorCreateWithoutSubOrdersInput, VendorUncheckedCreateWithoutSubOrdersInput>
  }

  export type OrderItemCreateWithoutSubOrderInput = {
    id?: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
    listing: ListingCreateNestedOneWithoutOrderItemsInput
  }

  export type OrderItemUncheckedCreateWithoutSubOrderInput = {
    id?: string
    listingId: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
  }

  export type OrderItemCreateOrConnectWithoutSubOrderInput = {
    where: OrderItemWhereUniqueInput
    create: XOR<OrderItemCreateWithoutSubOrderInput, OrderItemUncheckedCreateWithoutSubOrderInput>
  }

  export type OrderItemCreateManySubOrderInputEnvelope = {
    data: OrderItemCreateManySubOrderInput | OrderItemCreateManySubOrderInput[]
    skipDuplicates?: boolean
  }

  export type DisputeCreateWithoutSubOrderInput = {
    id?: string
    reason: string
    details: string
    isResolved?: boolean
    resolution?: string | null
    createdAt?: Date | string
    resolvedAt?: Date | string | null
  }

  export type DisputeUncheckedCreateWithoutSubOrderInput = {
    id?: string
    reason: string
    details: string
    isResolved?: boolean
    resolution?: string | null
    createdAt?: Date | string
    resolvedAt?: Date | string | null
  }

  export type DisputeCreateOrConnectWithoutSubOrderInput = {
    where: DisputeWhereUniqueInput
    create: XOR<DisputeCreateWithoutSubOrderInput, DisputeUncheckedCreateWithoutSubOrderInput>
  }

  export type DisputeCreateManySubOrderInputEnvelope = {
    data: DisputeCreateManySubOrderInput | DisputeCreateManySubOrderInput[]
    skipDuplicates?: boolean
  }

  export type WalletLedgerCreateWithoutSubOrderInput = {
    id?: string
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
    vendor: VendorCreateNestedOneWithoutLedgerEntriesInput
  }

  export type WalletLedgerUncheckedCreateWithoutSubOrderInput = {
    id?: string
    vendorId: string
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
  }

  export type WalletLedgerCreateOrConnectWithoutSubOrderInput = {
    where: WalletLedgerWhereUniqueInput
    create: XOR<WalletLedgerCreateWithoutSubOrderInput, WalletLedgerUncheckedCreateWithoutSubOrderInput>
  }

  export type WalletLedgerCreateManySubOrderInputEnvelope = {
    data: WalletLedgerCreateManySubOrderInput | WalletLedgerCreateManySubOrderInput[]
    skipDuplicates?: boolean
  }

  export type OrderUpsertWithoutSubOrdersInput = {
    update: XOR<OrderUpdateWithoutSubOrdersInput, OrderUncheckedUpdateWithoutSubOrdersInput>
    create: XOR<OrderCreateWithoutSubOrdersInput, OrderUncheckedCreateWithoutSubOrdersInput>
    where?: OrderWhereInput
  }

  export type OrderUpdateToOneWithWhereWithoutSubOrdersInput = {
    where?: OrderWhereInput
    data: XOR<OrderUpdateWithoutSubOrdersInput, OrderUncheckedUpdateWithoutSubOrdersInput>
  }

  export type OrderUpdateWithoutSubOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    buyer?: UserUpdateOneRequiredWithoutOrdersNestedInput
  }

  export type OrderUncheckedUpdateWithoutSubOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    buyerId?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VendorUpsertWithoutSubOrdersInput = {
    update: XOR<VendorUpdateWithoutSubOrdersInput, VendorUncheckedUpdateWithoutSubOrdersInput>
    create: XOR<VendorCreateWithoutSubOrdersInput, VendorUncheckedCreateWithoutSubOrdersInput>
    where?: VendorWhereInput
  }

  export type VendorUpdateToOneWithWhereWithoutSubOrdersInput = {
    where?: VendorWhereInput
    data: XOR<VendorUpdateWithoutSubOrdersInput, VendorUncheckedUpdateWithoutSubOrdersInput>
  }

  export type VendorUpdateWithoutSubOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutVendorProfileNestedInput
    listings?: ListingUpdateManyWithoutVendorNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutVendorNestedInput
  }

  export type VendorUncheckedUpdateWithoutSubOrdersInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    listings?: ListingUncheckedUpdateManyWithoutVendorNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutVendorNestedInput
  }

  export type OrderItemUpsertWithWhereUniqueWithoutSubOrderInput = {
    where: OrderItemWhereUniqueInput
    update: XOR<OrderItemUpdateWithoutSubOrderInput, OrderItemUncheckedUpdateWithoutSubOrderInput>
    create: XOR<OrderItemCreateWithoutSubOrderInput, OrderItemUncheckedCreateWithoutSubOrderInput>
  }

  export type OrderItemUpdateWithWhereUniqueWithoutSubOrderInput = {
    where: OrderItemWhereUniqueInput
    data: XOR<OrderItemUpdateWithoutSubOrderInput, OrderItemUncheckedUpdateWithoutSubOrderInput>
  }

  export type OrderItemUpdateManyWithWhereWithoutSubOrderInput = {
    where: OrderItemScalarWhereInput
    data: XOR<OrderItemUpdateManyMutationInput, OrderItemUncheckedUpdateManyWithoutSubOrderInput>
  }

  export type DisputeUpsertWithWhereUniqueWithoutSubOrderInput = {
    where: DisputeWhereUniqueInput
    update: XOR<DisputeUpdateWithoutSubOrderInput, DisputeUncheckedUpdateWithoutSubOrderInput>
    create: XOR<DisputeCreateWithoutSubOrderInput, DisputeUncheckedCreateWithoutSubOrderInput>
  }

  export type DisputeUpdateWithWhereUniqueWithoutSubOrderInput = {
    where: DisputeWhereUniqueInput
    data: XOR<DisputeUpdateWithoutSubOrderInput, DisputeUncheckedUpdateWithoutSubOrderInput>
  }

  export type DisputeUpdateManyWithWhereWithoutSubOrderInput = {
    where: DisputeScalarWhereInput
    data: XOR<DisputeUpdateManyMutationInput, DisputeUncheckedUpdateManyWithoutSubOrderInput>
  }

  export type DisputeScalarWhereInput = {
    AND?: DisputeScalarWhereInput | DisputeScalarWhereInput[]
    OR?: DisputeScalarWhereInput[]
    NOT?: DisputeScalarWhereInput | DisputeScalarWhereInput[]
    id?: StringFilter<"Dispute"> | string
    subOrderId?: StringFilter<"Dispute"> | string
    reason?: StringFilter<"Dispute"> | string
    details?: StringFilter<"Dispute"> | string
    isResolved?: BoolFilter<"Dispute"> | boolean
    resolution?: StringNullableFilter<"Dispute"> | string | null
    createdAt?: DateTimeFilter<"Dispute"> | Date | string
    resolvedAt?: DateTimeNullableFilter<"Dispute"> | Date | string | null
  }

  export type WalletLedgerUpsertWithWhereUniqueWithoutSubOrderInput = {
    where: WalletLedgerWhereUniqueInput
    update: XOR<WalletLedgerUpdateWithoutSubOrderInput, WalletLedgerUncheckedUpdateWithoutSubOrderInput>
    create: XOR<WalletLedgerCreateWithoutSubOrderInput, WalletLedgerUncheckedCreateWithoutSubOrderInput>
  }

  export type WalletLedgerUpdateWithWhereUniqueWithoutSubOrderInput = {
    where: WalletLedgerWhereUniqueInput
    data: XOR<WalletLedgerUpdateWithoutSubOrderInput, WalletLedgerUncheckedUpdateWithoutSubOrderInput>
  }

  export type WalletLedgerUpdateManyWithWhereWithoutSubOrderInput = {
    where: WalletLedgerScalarWhereInput
    data: XOR<WalletLedgerUpdateManyMutationInput, WalletLedgerUncheckedUpdateManyWithoutSubOrderInput>
  }

  export type SubOrderCreateWithoutItemsInput = {
    id?: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    order: OrderCreateNestedOneWithoutSubOrdersInput
    vendor: VendorCreateNestedOneWithoutSubOrdersInput
    disputes?: DisputeCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderUncheckedCreateWithoutItemsInput = {
    id?: string
    orderId: string
    vendorId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    disputes?: DisputeUncheckedCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderCreateOrConnectWithoutItemsInput = {
    where: SubOrderWhereUniqueInput
    create: XOR<SubOrderCreateWithoutItemsInput, SubOrderUncheckedCreateWithoutItemsInput>
  }

  export type ListingCreateWithoutOrderItemsInput = {
    id?: string
    type?: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint | number
    currency?: string
    stock?: number | null
    durationMinutes?: number | null
    locationLabel?: string | null
    images?: ListingCreateimagesInput | string[]
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    vendor: VendorCreateNestedOneWithoutListingsInput
  }

  export type ListingUncheckedCreateWithoutOrderItemsInput = {
    id?: string
    vendorId: string
    type?: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint | number
    currency?: string
    stock?: number | null
    durationMinutes?: number | null
    locationLabel?: string | null
    images?: ListingCreateimagesInput | string[]
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ListingCreateOrConnectWithoutOrderItemsInput = {
    where: ListingWhereUniqueInput
    create: XOR<ListingCreateWithoutOrderItemsInput, ListingUncheckedCreateWithoutOrderItemsInput>
  }

  export type SubOrderUpsertWithoutItemsInput = {
    update: XOR<SubOrderUpdateWithoutItemsInput, SubOrderUncheckedUpdateWithoutItemsInput>
    create: XOR<SubOrderCreateWithoutItemsInput, SubOrderUncheckedCreateWithoutItemsInput>
    where?: SubOrderWhereInput
  }

  export type SubOrderUpdateToOneWithWhereWithoutItemsInput = {
    where?: SubOrderWhereInput
    data: XOR<SubOrderUpdateWithoutItemsInput, SubOrderUncheckedUpdateWithoutItemsInput>
  }

  export type SubOrderUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutSubOrdersNestedInput
    vendor?: VendorUpdateOneRequiredWithoutSubOrdersNestedInput
    disputes?: DisputeUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderUncheckedUpdateWithoutItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    disputes?: DisputeUncheckedUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutSubOrderNestedInput
  }

  export type ListingUpsertWithoutOrderItemsInput = {
    update: XOR<ListingUpdateWithoutOrderItemsInput, ListingUncheckedUpdateWithoutOrderItemsInput>
    create: XOR<ListingCreateWithoutOrderItemsInput, ListingUncheckedCreateWithoutOrderItemsInput>
    where?: ListingWhereInput
  }

  export type ListingUpdateToOneWithWhereWithoutOrderItemsInput = {
    where?: ListingWhereInput
    data: XOR<ListingUpdateWithoutOrderItemsInput, ListingUncheckedUpdateWithoutOrderItemsInput>
  }

  export type ListingUpdateWithoutOrderItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendor?: VendorUpdateOneRequiredWithoutListingsNestedInput
  }

  export type ListingUncheckedUpdateWithoutOrderItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VendorCreateWithoutLedgerEntriesInput = {
    id?: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutVendorProfileInput
    listings?: ListingCreateNestedManyWithoutVendorInput
    subOrders?: SubOrderCreateNestedManyWithoutVendorInput
  }

  export type VendorUncheckedCreateWithoutLedgerEntriesInput = {
    id?: string
    userId: string
    storeName: string
    slug: string
    tagline?: string | null
    bio?: string | null
    city?: string | null
    state?: string | null
    logoUrl?: string | null
    isVerified?: boolean
    commissionRateBps?: number
    bankName?: string | null
    bankCode?: string | null
    accountNumber?: string | null
    accountName?: string | null
    paystackRecipient?: string | null
    availableBalanceKobo?: bigint | number
    pendingEscrowKobo?: bigint | number
    createdAt?: Date | string
    updatedAt?: Date | string
    listings?: ListingUncheckedCreateNestedManyWithoutVendorInput
    subOrders?: SubOrderUncheckedCreateNestedManyWithoutVendorInput
  }

  export type VendorCreateOrConnectWithoutLedgerEntriesInput = {
    where: VendorWhereUniqueInput
    create: XOR<VendorCreateWithoutLedgerEntriesInput, VendorUncheckedCreateWithoutLedgerEntriesInput>
  }

  export type SubOrderCreateWithoutLedgerEntriesInput = {
    id?: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    order: OrderCreateNestedOneWithoutSubOrdersInput
    vendor: VendorCreateNestedOneWithoutSubOrdersInput
    items?: OrderItemCreateNestedManyWithoutSubOrderInput
    disputes?: DisputeCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderUncheckedCreateWithoutLedgerEntriesInput = {
    id?: string
    orderId: string
    vendorId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutSubOrderInput
    disputes?: DisputeUncheckedCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderCreateOrConnectWithoutLedgerEntriesInput = {
    where: SubOrderWhereUniqueInput
    create: XOR<SubOrderCreateWithoutLedgerEntriesInput, SubOrderUncheckedCreateWithoutLedgerEntriesInput>
  }

  export type VendorUpsertWithoutLedgerEntriesInput = {
    update: XOR<VendorUpdateWithoutLedgerEntriesInput, VendorUncheckedUpdateWithoutLedgerEntriesInput>
    create: XOR<VendorCreateWithoutLedgerEntriesInput, VendorUncheckedCreateWithoutLedgerEntriesInput>
    where?: VendorWhereInput
  }

  export type VendorUpdateToOneWithWhereWithoutLedgerEntriesInput = {
    where?: VendorWhereInput
    data: XOR<VendorUpdateWithoutLedgerEntriesInput, VendorUncheckedUpdateWithoutLedgerEntriesInput>
  }

  export type VendorUpdateWithoutLedgerEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutVendorProfileNestedInput
    listings?: ListingUpdateManyWithoutVendorNestedInput
    subOrders?: SubOrderUpdateManyWithoutVendorNestedInput
  }

  export type VendorUncheckedUpdateWithoutLedgerEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    storeName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    tagline?: NullableStringFieldUpdateOperationsInput | string | null
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    city?: NullableStringFieldUpdateOperationsInput | string | null
    state?: NullableStringFieldUpdateOperationsInput | string | null
    logoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    commissionRateBps?: IntFieldUpdateOperationsInput | number
    bankName?: NullableStringFieldUpdateOperationsInput | string | null
    bankCode?: NullableStringFieldUpdateOperationsInput | string | null
    accountNumber?: NullableStringFieldUpdateOperationsInput | string | null
    accountName?: NullableStringFieldUpdateOperationsInput | string | null
    paystackRecipient?: NullableStringFieldUpdateOperationsInput | string | null
    availableBalanceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    pendingEscrowKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    listings?: ListingUncheckedUpdateManyWithoutVendorNestedInput
    subOrders?: SubOrderUncheckedUpdateManyWithoutVendorNestedInput
  }

  export type SubOrderUpsertWithoutLedgerEntriesInput = {
    update: XOR<SubOrderUpdateWithoutLedgerEntriesInput, SubOrderUncheckedUpdateWithoutLedgerEntriesInput>
    create: XOR<SubOrderCreateWithoutLedgerEntriesInput, SubOrderUncheckedCreateWithoutLedgerEntriesInput>
    where?: SubOrderWhereInput
  }

  export type SubOrderUpdateToOneWithWhereWithoutLedgerEntriesInput = {
    where?: SubOrderWhereInput
    data: XOR<SubOrderUpdateWithoutLedgerEntriesInput, SubOrderUncheckedUpdateWithoutLedgerEntriesInput>
  }

  export type SubOrderUpdateWithoutLedgerEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutSubOrdersNestedInput
    vendor?: VendorUpdateOneRequiredWithoutSubOrdersNestedInput
    items?: OrderItemUpdateManyWithoutSubOrderNestedInput
    disputes?: DisputeUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderUncheckedUpdateWithoutLedgerEntriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutSubOrderNestedInput
    disputes?: DisputeUncheckedUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderCreateWithoutDisputesInput = {
    id?: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    order: OrderCreateNestedOneWithoutSubOrdersInput
    vendor: VendorCreateNestedOneWithoutSubOrdersInput
    items?: OrderItemCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderUncheckedCreateWithoutDisputesInput = {
    id?: string
    orderId: string
    vendorId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    items?: OrderItemUncheckedCreateNestedManyWithoutSubOrderInput
    ledgerEntries?: WalletLedgerUncheckedCreateNestedManyWithoutSubOrderInput
  }

  export type SubOrderCreateOrConnectWithoutDisputesInput = {
    where: SubOrderWhereUniqueInput
    create: XOR<SubOrderCreateWithoutDisputesInput, SubOrderUncheckedCreateWithoutDisputesInput>
  }

  export type SubOrderUpsertWithoutDisputesInput = {
    update: XOR<SubOrderUpdateWithoutDisputesInput, SubOrderUncheckedUpdateWithoutDisputesInput>
    create: XOR<SubOrderCreateWithoutDisputesInput, SubOrderUncheckedCreateWithoutDisputesInput>
    where?: SubOrderWhereInput
  }

  export type SubOrderUpdateToOneWithWhereWithoutDisputesInput = {
    where?: SubOrderWhereInput
    data: XOR<SubOrderUpdateWithoutDisputesInput, SubOrderUncheckedUpdateWithoutDisputesInput>
  }

  export type SubOrderUpdateWithoutDisputesInput = {
    id?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutSubOrdersNestedInput
    vendor?: VendorUpdateOneRequiredWithoutSubOrdersNestedInput
    items?: OrderItemUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderUncheckedUpdateWithoutDisputesInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutSubOrderNestedInput
  }

  export type OrderCreateManyBuyerInput = {
    id?: string
    orderNumber: string
    customerName?: string | null
    customerEmail: string
    customerPhone?: string | null
    deliveryAddress?: string | null
    deliveryCity?: string | null
    deliveryState?: string | null
    totalAmountKobo: bigint | number
    currency?: string
    paystackRef: string
    paystackAccess?: string | null
    isPaid?: boolean
    paidAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OrderUpdateWithoutBuyerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subOrders?: SubOrderUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateWithoutBuyerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subOrders?: SubOrderUncheckedUpdateManyWithoutOrderNestedInput
  }

  export type OrderUncheckedUpdateManyWithoutBuyerInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderNumber?: StringFieldUpdateOperationsInput | string
    customerName?: NullableStringFieldUpdateOperationsInput | string | null
    customerEmail?: StringFieldUpdateOperationsInput | string
    customerPhone?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryAddress?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryCity?: NullableStringFieldUpdateOperationsInput | string | null
    deliveryState?: NullableStringFieldUpdateOperationsInput | string | null
    totalAmountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    paystackRef?: StringFieldUpdateOperationsInput | string
    paystackAccess?: NullableStringFieldUpdateOperationsInput | string | null
    isPaid?: BoolFieldUpdateOperationsInput | boolean
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ListingCreateManyVendorInput = {
    id?: string
    type?: $Enums.ListingType
    title: string
    slug: string
    description: string
    category: string
    priceKobo: bigint | number
    currency?: string
    stock?: number | null
    durationMinutes?: number | null
    locationLabel?: string | null
    images?: ListingCreateimagesInput | string[]
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubOrderCreateManyVendorInput = {
    id?: string
    orderId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WalletLedgerCreateManyVendorInput = {
    id?: string
    subOrderId?: string | null
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
  }

  export type ListingUpdateWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderItems?: OrderItemUpdateManyWithoutListingNestedInput
  }

  export type ListingUncheckedUpdateWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    orderItems?: OrderItemUncheckedUpdateManyWithoutListingNestedInput
  }

  export type ListingUncheckedUpdateManyWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumListingTypeFieldUpdateOperationsInput | $Enums.ListingType
    title?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    priceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    currency?: StringFieldUpdateOperationsInput | string
    stock?: NullableIntFieldUpdateOperationsInput | number | null
    durationMinutes?: NullableIntFieldUpdateOperationsInput | number | null
    locationLabel?: NullableStringFieldUpdateOperationsInput | string | null
    images?: ListingUpdateimagesInput | string[]
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubOrderUpdateWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    order?: OrderUpdateOneRequiredWithoutSubOrdersNestedInput
    items?: OrderItemUpdateManyWithoutSubOrderNestedInput
    disputes?: DisputeUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderUncheckedUpdateWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutSubOrderNestedInput
    disputes?: DisputeUncheckedUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderUncheckedUpdateManyWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    orderId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletLedgerUpdateWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subOrder?: SubOrderUpdateOneWithoutLedgerEntriesNestedInput
  }

  export type WalletLedgerUncheckedUpdateWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    subOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletLedgerUncheckedUpdateManyWithoutVendorInput = {
    id?: StringFieldUpdateOperationsInput | string
    subOrderId?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemCreateManyListingInput = {
    id?: string
    subOrderId: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
  }

  export type OrderItemUpdateWithoutListingInput = {
    id?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
    subOrder?: SubOrderUpdateOneRequiredWithoutItemsNestedInput
  }

  export type OrderItemUncheckedUpdateWithoutListingInput = {
    id?: StringFieldUpdateOperationsInput | string
    subOrderId?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
  }

  export type OrderItemUncheckedUpdateManyWithoutListingInput = {
    id?: StringFieldUpdateOperationsInput | string
    subOrderId?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
  }

  export type SubOrderCreateManyOrderInput = {
    id?: string
    vendorId: string
    subtotalKobo: bigint | number
    deliveryFeeKobo?: bigint | number
    platformFeeKobo: bigint | number
    vendorPayoutKobo: bigint | number
    status?: $Enums.OrderStatus
    escrowStatus?: $Enums.EscrowStatus
    bookingSlot?: Date | string | null
    bookingNotes?: string | null
    deliveredAt?: Date | string | null
    confirmedAt?: Date | string | null
    releasedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubOrderUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendor?: VendorUpdateOneRequiredWithoutSubOrdersNestedInput
    items?: OrderItemUpdateManyWithoutSubOrderNestedInput
    disputes?: DisputeUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderUncheckedUpdateWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    items?: OrderItemUncheckedUpdateManyWithoutSubOrderNestedInput
    disputes?: DisputeUncheckedUpdateManyWithoutSubOrderNestedInput
    ledgerEntries?: WalletLedgerUncheckedUpdateManyWithoutSubOrderNestedInput
  }

  export type SubOrderUncheckedUpdateManyWithoutOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    subtotalKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    deliveryFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    platformFeeKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    vendorPayoutKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    status?: EnumOrderStatusFieldUpdateOperationsInput | $Enums.OrderStatus
    escrowStatus?: EnumEscrowStatusFieldUpdateOperationsInput | $Enums.EscrowStatus
    bookingSlot?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    bookingNotes?: NullableStringFieldUpdateOperationsInput | string | null
    deliveredAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    confirmedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    releasedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderItemCreateManySubOrderInput = {
    id?: string
    listingId: string
    titleSnapshot: string
    unitPriceKobo: bigint | number
    quantity?: number
    fulfillment?: $Enums.FulfillmentType
  }

  export type DisputeCreateManySubOrderInput = {
    id?: string
    reason: string
    details: string
    isResolved?: boolean
    resolution?: string | null
    createdAt?: Date | string
    resolvedAt?: Date | string | null
  }

  export type WalletLedgerCreateManySubOrderInput = {
    id?: string
    vendorId: string
    type: $Enums.LedgerEntryType
    amountKobo: bigint | number
    description: string
    reference?: string | null
    createdAt?: Date | string
  }

  export type OrderItemUpdateWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
    listing?: ListingUpdateOneRequiredWithoutOrderItemsNestedInput
  }

  export type OrderItemUncheckedUpdateWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    listingId?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
  }

  export type OrderItemUncheckedUpdateManyWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    listingId?: StringFieldUpdateOperationsInput | string
    titleSnapshot?: StringFieldUpdateOperationsInput | string
    unitPriceKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    quantity?: IntFieldUpdateOperationsInput | number
    fulfillment?: EnumFulfillmentTypeFieldUpdateOperationsInput | $Enums.FulfillmentType
  }

  export type DisputeUpdateWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    details?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DisputeUncheckedUpdateWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    details?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DisputeUncheckedUpdateManyWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    details?: StringFieldUpdateOperationsInput | string
    isResolved?: BoolFieldUpdateOperationsInput | boolean
    resolution?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    resolvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type WalletLedgerUpdateWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vendor?: VendorUpdateOneRequiredWithoutLedgerEntriesNestedInput
  }

  export type WalletLedgerUncheckedUpdateWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WalletLedgerUncheckedUpdateManyWithoutSubOrderInput = {
    id?: StringFieldUpdateOperationsInput | string
    vendorId?: StringFieldUpdateOperationsInput | string
    type?: EnumLedgerEntryTypeFieldUpdateOperationsInput | $Enums.LedgerEntryType
    amountKobo?: BigIntFieldUpdateOperationsInput | bigint | number
    description?: StringFieldUpdateOperationsInput | string
    reference?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}