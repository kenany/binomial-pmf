# binomial-pmf

Binomial probability mass function.

## Example

```javascript
import { pmf } from 'binomial-pmf';

pmf(2, 3, 0.7);
// => 0.441
```

## Installation

```bash
$ npm install binomial-pmf
```

## API

```javascript
import { pmf } from 'binomial-pmf';
```

### `pmf(k: number, n: number, p: number)`

Returns the probability of getting exactly _Number_ `k` successes in _Number_
`n` trials given that the probability of a success is _Number_ `p`.
