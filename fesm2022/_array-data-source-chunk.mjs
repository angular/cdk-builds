import { isObservable, of } from 'rxjs';
import { DataSource } from './_data-source-chunk.mjs';

class ArrayDataSource extends DataSource {
  _data;
  constructor(_data) {
    super();
    this._data = _data;
  }
  connect() {
    return isObservable(this._data) ? this._data : of(this._data);
  }
  disconnect() {}
}

export { ArrayDataSource };
//# sourceMappingURL=_array-data-source-chunk.mjs.map
