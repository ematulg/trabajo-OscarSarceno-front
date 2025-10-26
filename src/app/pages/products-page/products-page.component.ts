import { AfterViewInit, Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButton } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatFormField, MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from "@angular/material/tooltip";
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators, FormGroupDirective } from '@angular/forms';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { distinctUntilChanged, startWith } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { SnackbarService } from '../../services/snackbar.service';
import { ProductService } from '../../services/product.service';
import type { ProductByIdResponse } from '../../interfaces/products/product-by-id.interface';
import type { UpdateProductRequest } from '../../interfaces/products/update-product.interface';
import type { ProductsResponse } from '../../interfaces/products/products.interface';
import type { Product } from '../../interfaces/products/product.interface';
import type { CategoriesResponse } from '../../interfaces/products/categories.interface';
import type { CreateProductRequest } from '../../interfaces/products/create-product.interface';

@Component({
  selector: 'app-products-page',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatButton,
    MatIconModule,
    MatFormField,
    MatFormFieldModule,
    MatInputModule,
    MatTooltipModule,
    ReactiveFormsModule,
    MatSortModule,
    CommonModule,
    MatCheckboxModule,
    MatSelectModule,
  ],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.scss'
})
export default class ProductsPageComponent implements OnInit, AfterViewInit {

  private _fb = inject(FormBuilder);
  private _productService = inject(ProductService);
  private _snackbarService = inject(SnackbarService);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild('createFormDir') private createFormDir!: FormGroupDirective;
  @ViewChild('editFormDir') private editFormDir!: FormGroupDirective;

  title = signal<string>('Listado de Productos');
  show = signal<string>('table');
  productIdEdit = signal<number>(0);
  skuEdit = signal<string>('');
  productsList: Product[] = [];
  categoriesList: CategoriesResponse[] = [];

  displayedColumns: string[] = ['product_id', 'product_name', 'sku', 'description', 'price', 'category', 'status', 'actions'];
  dataSource = new MatTableDataSource<Product>([]);

  searchControl = new FormControl('');

  createForm: FormGroup = this._fb.group({
    nameC: ['', [Validators.required]],
    skuC: ['', [Validators.required]],
    descriptionC: ['', [Validators.required]],
    priceC: [0, [Validators.required, Validators.min(1)]],
    categoryIdC: [null, [Validators.required]]
  });

  editForm: FormGroup = this._fb.group({
    nameE: ['', [Validators.required]],
    skuE: ['', [Validators.required]],
    descriptionE: ['', [Validators.required]],
    priceE: [0, [Validators.required, Validators.min(1)]],
    categoryIdE: [null, [Validators.required]],
    statusE: [false, [Validators.required]]
  });

  ngOnInit(): void {
    this.setupFilter(); // Configurar búsqueda y predicado antes de cargar datos

    // Suscribirse a cambios del input de búsqueda
    this.searchControl.valueChanges
      ?.pipe(
        startWith(this.searchControl.value ?? ''),
        distinctUntilChanged()
      )
      .subscribe(term => this.applyFilter(term ?? ''));

    this.getProductos();
    this.getCategories();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort; // Habilita ordenamiento
  }

  onAddProduct(): void {
    this.title.set('Agregar Nuevo Producto');
    this.show.set('formAdd');
  }

  onEditProduct(element: Product): void {
    this.title.set(`Editar Producto:  ${element.sku} - ${element.product_name}`);
    this.show.set('formEdit');
    this.getProductById(element.product_id);
  }

  onBack(): void {
    this.title.set('Listado de Productos');
    this.show.set('table');
    this.resetCreateForm(); // Limpia el formulario de creación si estaba abierto
    this.resetEditForm(); // Limpia el formulario de edición si estaba abierto
    this.skuEdit.set('');
    this.productIdEdit.set(0);
  }

  onSaveProduct(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }

    const newProduct: CreateProductRequest = {
      name: this.createForm.value.nameC,
      sku: this.createForm.value.skuC,
      description: this.createForm.value.descriptionC,
      price: this.createForm.value.priceC,
      categoryId: this.createForm.value.categoryIdC
    };

    this._productService.createProduct(newProduct).subscribe({
      next: (response) => {
        this.getProductos();
        this._snackbarService.openSnackBar('Producto creado exitosamente', 'success');
        this.resetCreateForm();
        this.onBack();
      },
      error: (error) => {
        this._snackbarService.openSnackBar('Error al crear producto', 'error');
      }
    });
  }

  onSaveEditedProduct(): void {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    const updateProduct: UpdateProductRequest = {
      productId: this.productIdEdit(),
      name: this.editForm.value.nameE,
      sku: this.editForm.value.skuE,
      description: this.editForm.value.descriptionE,
      price: this.editForm.value.priceE,
      categoryId: this.editForm.value.categoryIdE,
      isActive: this.editForm.value.statusE
    };

    this._productService.updateProduct(updateProduct).subscribe({
      next: (response) => {
        this.getProductos();
        this._snackbarService.openSnackBar('Producto editado exitosamente', 'success');
        this.resetEditForm();
        this.onBack();
      },
      error: (error) => {
        this._snackbarService.openSnackBar('Error al editar producto', 'error');
      }
    });
  }

  applyFilter(term: string): void {
    this.dataSource.filter = (term ?? '').trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage(); // Reset página
    }
  }

  private getProductos(): void {
    this._productService.getProducts().subscribe({
      next: (products: ProductsResponse[]) => {
        this.productsList = products.map(prod => ({
          product_id: prod.productId,
          product_name: prod.name,
          sku: prod.sku,
          description: prod.description,
          price: prod.price,
          category: prod.categoryName,
          status: prod.isActive ? 'Activo' : 'Inactivo'
        }));
        this.dataSource.data = this.productsList;

        // Reaplicar filtro sobre los nuevos datos
        this.applyFilter(this.searchControl.value ?? '');
      },
      error: (error) => {
        this._snackbarService.openSnackBar('Error al obtener productos', 'error');
      }
    });
  }

  private getCategories(): void {
    this._productService.getCategories().subscribe({
      next: (categories) => {
        this.categoriesList = categories;
      },
      error: (error) => {
        this._snackbarService.openSnackBar('Error al obtener categorías', 'error');
      }
    });
  }

  private getProductById(id: number): void {
    this._productService.getProductById(id).subscribe({
      next: (product: ProductByIdResponse) => {
        this.productIdEdit.set(product.productId);
        this.skuEdit.set(product.sku);
        // Rellenar el formulario de edición con los datos del producto
        this.editForm.setValue({
          nameE: product.name,
          skuE: product.sku,
          descriptionE: product.description,
          priceE: product.price,
          categoryIdE: product.categoryId,
          statusE: product.isActive
        });
      },
      error: (error) => {
        this._snackbarService.openSnackBar('Error al obtener producto por ID', 'error');
      }
    });
  }

  private setupFilter(): void {
    // Búsqueda en múltiples columnas
    this.dataSource.filterPredicate = (data: Product, filter: string) => {
      if (!filter) return true;
      const term = filter.trim().toLowerCase();
      return [
        data.product_name,
        data.sku,
        data.category,
        data.status,
        data.description
      ]
        .filter(v => v !== null && v !== undefined)
        .some(v => String(v).toLowerCase().includes(term));
    };
  }

  private resetCreateForm(): void {
    this.createFormDir?.resetForm({
      nameC: '',
      skuC: '',
      descriptionC: '',
      priceC: 0,
      categoryIdC: null
    });
  }

  private resetEditForm(): void {
    this.editFormDir?.resetForm({
      nameE: '',
      skuE: '',
      descriptionE: '',
      priceE: 0,
      categoryIdE: null,
      statusE: false
    });
  }

}
