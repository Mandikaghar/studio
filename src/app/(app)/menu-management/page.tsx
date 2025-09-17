

'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { menuData as initialMenuData, type MenuCategory, type MenuItem } from '@/lib/data';
import { PlusCircle, MoreVertical, Trash2, Edit, Upload, Download, FileUp, FileDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type EditableMenuItem = Omit<MenuItem, 'id'> & { id?: string; imageFile?: File | null; };


const MenuItemForm = ({
  item: initialItem,
  categories,
  onSave,
  onClose,
}: {
  item?: EditableMenuItem | null,
  categories: string[],
  onSave: (item: EditableMenuItem) => void,
  onClose: () => void,
}) => {
  const [item, setItem] = useState<EditableMenuItem>(initialItem || { name: '', description: '', price: 0, image: '', imageHint: 'custom food', category: categories[0] || ''});
  const [previewImage, setPreviewImage] = useState<string | null>(initialItem?.image || null);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setItem(prev => ({ ...prev, [name]: value }));
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setItem(prev => ({ ...prev, price: Number(e.target.value) || 0 }));
  };
  
  const handleCategoryChange = (value: string) => {
    setItem(prev => ({...prev, category: value}));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setItem(prev => ({ ...prev, imageFile: file }));

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.name || item.price <= 0 || !item.category) {
        toast({
            variant: "destructive",
            title: "Validation Error",
            description: "Please fill in all required fields (Name, Price > 0, Category).",
        });
        return;
    }

    const finalItem: EditableMenuItem = {
        ...item,
        image: previewImage || item.image || '/placeholder.svg'
    };
    onSave(finalItem);
  };

  return (
     <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Item Name</Label>
            <Input id="name" name="name" value={item.name} onChange={handleInputChange} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" value={item.description} onChange={handleInputChange} />
          </div>
           <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="price">Price</Label>
                <Input id="price" name="price" type="number" value={item.price} onChange={handlePriceChange} required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select name="category" value={item.category} onValueChange={handleCategoryChange} required>
                <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                    {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                </SelectContent>
                </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Image</Label>
            <div className="flex items-center gap-4">
                {previewImage ? (
                    <Image src={previewImage} alt="Preview" width={80} height={80} className="rounded-md object-cover" />
                ) : (
                    <div className="w-20 h-20 bg-muted rounded-md flex items-center justify-center text-muted-foreground">
                        No Image
                    </div>
                )}
                <Input id="imageFile" name="imageFile" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                <Label htmlFor="imageFile" className="cursor-pointer inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
                    <Upload className="mr-2" /> Upload
                </Label>
            </div>
          </div>
          <DialogFooter>
             <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
             </DialogClose>
            <Button type="submit">Save Item</Button>
          </DialogFooter>
        </form>
  )
};


export default function MenuManagementPage() {
  const [menu, setMenu] = useState<MenuCategory[]>(initialMenuData);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const { toast } = useToast();

  const categories = menu.map(c => c.name);

  const handleSaveItem = (itemData: EditableMenuItem) => {
    setMenu(currentMenu => {
      const newMenu = JSON.parse(JSON.stringify(currentMenu)); // Deep copy
      const categoryIndex = newMenu.findIndex((c: MenuCategory) => c.name === itemData.category);

      if (categoryIndex === -1) {
          // This should not happen with the select dropdown, but as a safeguard
          toast({ variant: "destructive", title: "Error", description: "Invalid category selected."});
          return currentMenu;
      }
      
      if (itemData.id) { // Editing existing item
        let oldCategoryIndex = -1;
        let itemIndex = -1;

        // Find the item and its category
        for(let i=0; i<newMenu.length; i++) {
            const foundIndex = newMenu[i].items.findIndex((i: MenuItem) => i.id === itemData.id);
            if(foundIndex > -1) {
                oldCategoryIndex = i;
                itemIndex = foundIndex;
                break;
            }
        }
        
        if (itemIndex > -1 && oldCategoryIndex > -1) {
             const originalItem = newMenu[oldCategoryIndex].items[itemIndex];
             // Category has changed
             if(oldCategoryIndex !== categoryIndex){
                 // Remove from old category
                 newMenu[oldCategoryIndex].items.splice(itemIndex, 1);
                 // Add to new category
                 newMenu[categoryIndex].items.push({ ...originalItem, ...itemData });
             } else {
                 // Update in place
                newMenu[categoryIndex].items[itemIndex] = { ...originalItem, ...itemData };
             }
        }

      } else { // Adding new item
         const newItem: MenuItem = {
             ...itemData,
             id: `custom-${Date.now()}`,
             image: itemData.image || 'https://picsum.photos/seed/new/600/400',
             imageHint: itemData.imageHint || 'food plate',
         };
         newMenu[categoryIndex].items.push(newItem);
      }
      return newMenu;
    });

    toast({
        title: itemData.id ? "Item Updated" : "Item Added",
        description: `"${itemData.name}" has been successfully saved.`,
    });
    
    setIsDialogOpen(false);
    setEditingItem(null);
  };

  const handleAddNewItem = () => {
    setEditingItem(null);
    setIsDialogOpen(true);
  };

  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setIsDialogOpen(true);
  };

  const handleDeleteItem = (itemToDelete: MenuItem) => {
     setMenu(currentMenu => {
        const newMenu = currentMenu.map(category => {
            if (category.name === itemToDelete.category) {
                return {
                    ...category,
                    items: category.items.filter(item => item.id !== itemToDelete.id)
                }
            }
            return category;
        });
        return newMenu;
     });
     
     toast({
         variant: "destructive",
         title: "Item Deleted",
         description: `"${itemToDelete.name}" has been removed from the menu.`
     });
  };

  const handleExportCSV = () => {
    const headers = ['category', 'name', 'description', 'price'];
    const rows = menu.flatMap(category => 
        category.items.map(item => [
            `"${category.name.replace(/"/g, '""')}"`,
            `"${item.name.replace(/"/g, '""')}"`,
            `"${item.description.replace(/"/g, '""')}"`,
            item.price
        ].join(','))
    );

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "menu-export.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const text = e.target?.result as string;
        if (!text) {
             toast({ variant: "destructive", title: "Import Error", description: "File is empty or could not be read."});
             return;
        }

        const lines = text.split(/\r\n|\n/).filter(line => line.trim() !== '');
        if (lines.length < 2) {
             toast({ variant: "destructive", title: "Import Error", description: "CSV must have a header and at least one data row."});
             return;
        }
        
        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
        const requiredHeaders = ['category', 'name', 'price'];
        const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));

        if (missingHeaders.length > 0) {
            toast({ variant: "destructive", title: "Import Error", description: `CSV is missing required headers: ${missingHeaders.join(', ')}.`});
            return;
        }
        
        const newItems: Omit<MenuItem, 'id' | 'image' | 'imageHint'>[] = [];
        for(let i=1; i<lines.length; i++) {
            const values = lines[i].match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g) || [];
            const entry: { [key: string]: string } = {};
            headers.forEach((header, index) => {
                entry[header] = (values[index] || '').replace(/"/g, '');
            });

            const price = parseFloat(entry.price);
            if (!entry.category || !entry.name || isNaN(price) || price <= 0) {
                toast({ variant: "destructive", title: "Skipping Row", description: `Skipping invalid data in row ${i + 1}. Check required fields.` });
                continue;
            }

            newItems.push({
                category: entry.category,
                name: entry.name,
                description: entry.description || '',
                price: price,
            });
        }
        
        if (newItems.length > 0) {
            setMenu(currentMenu => {
                const newMenu = JSON.parse(JSON.stringify(currentMenu));
                
                newItems.forEach(newItemData => {
                    let categoryIndex = newMenu.findIndex((c: MenuCategory) => c.name === newItemData.category);
                    // Create category if it doesn't exist
                    if (categoryIndex === -1) {
                        newMenu.push({ name: newItemData.category, items: [] });
                        categoryIndex = newMenu.length - 1;
                    }
                    
                    const newItem: MenuItem = {
                         ...newItemData,
                         id: `csv-${Date.now()}-${Math.random()}`,
                         image: 'https://picsum.photos/seed/new/600/400',
                         imageHint: 'food plate'
                    };
                    newMenu[categoryIndex].items.push(newItem);
                });
                return newMenu;
            });
            toast({ title: "Import Successful", description: `Added ${newItems.length} new items to the menu.`});
        }
    };
    reader.readAsText(file);
    // Reset file input
    event.target.value = '';
  };


  return (
    <div className="p-4 md:p-8">
      <Dialog open={isDialogOpen} onOpenChange={(open) => { setIsDialogOpen(open); if(!open) setEditingItem(null); }}>
          <DialogContent className="sm:max-w-[480px]">
             <DialogHeader>
                <DialogTitle>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</DialogTitle>
                <DialogDescription>
                    {editingItem ? 'Update the details for this item.' : 'Fill in the details for the new menu item.'}
                </DialogDescription>
            </DialogHeader>
            <MenuItemForm 
                item={editingItem}
                categories={categories}
                onSave={handleSaveItem}
                onClose={() => setIsDialogOpen(false)}
            />
          </DialogContent>
      </Dialog>
      
      <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Menu Management</h1>
          <p className="text-muted-foreground">
            Add, edit, or remove menu items.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <input type="file" id="csv-import" className="hidden" accept=".csv" onChange={handleImportCSV} />
            <Button variant="outline" asChild>
                <Label htmlFor="csv-import" className="cursor-pointer">
                    <FileUp className="mr-2" /> Import CSV
                </Label>
            </Button>
            <Button variant="outline" onClick={handleExportCSV}>
                <FileDown className="mr-2" /> Export CSV
            </Button>
            <Button onClick={handleAddNewItem}>
            <PlusCircle className="mr-2" />
            Add New Item
            </Button>
        </div>
      </header>

      <div className="space-y-8">
        {menu.map((category) => (
          <Card key={category.name}>
            <CardHeader>
              <CardTitle>{category.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">Image</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead className="hidden md:table-cell">Description</TableHead>
                    <TableHead className="text-right w-[50px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {category.items.length === 0 ? (
                      <TableRow>
                          <TableCell colSpan={5} className="h-24 text-center">
                              No items in this category.
                          </TableCell>
                      </TableRow>
                  ) : (
                      category.items.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={48}
                              height={48}
                              className="rounded-md object-cover"
                            />
                          </TableCell>
                          <TableCell className="font-medium">{item.name}</TableCell>
                          <TableCell>₹{item.price.toFixed(2)}</TableCell>
                          <TableCell className="hidden md:table-cell text-muted-foreground">
                            {item.description}
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleEditItem(item)}>
                                  <Edit className="mr-2 h-4 w-4" />
                                  <span>Edit</span>
                                </DropdownMenuItem>
                                
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <button className="relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full text-destructive">
                                      <Trash2 className="mr-2 h-4 w-4" />
                                      <span>Delete</span>
                                    </button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the item "{item.name}" from your menu.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDeleteItem(item)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                                
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

    

    