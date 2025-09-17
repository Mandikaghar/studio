
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useInventory } from '@/context/inventory-context';
import { Download, Upload, PlusCircle, WandSparkles, FileImage } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function InventoryPage() {
  const { inventoryItems, expenses } = useInventory();
  
  return (
    <div className="p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Inventory & Expenses</h1>
        <p className="text-muted-foreground">
          Manage stock, track expenses, and upload procurement data.
        </p>
      </header>

      <Tabs defaultValue="inventory">
        <TabsList className="mb-4">
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="data-upload">Data Upload</TabsTrigger>
        </TabsList>
        
        <TabsContent value="inventory">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Current Stock</CardTitle>
                <CardDescription>Items available in your inventory.</CardDescription>
              </div>
              <Button>
                <PlusCircle className="mr-2" /> Add Item
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item Name</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Purchase Date</TableHead>
                    <TableHead className="text-right">Price per Unit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventoryItems.map(item => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{item.unit}</TableCell>
                      <TableCell>{new Date(item.purchaseDate).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Miscellaneous Expenses</CardTitle>
                <CardDescription>Record of non-inventory related expenses.</CardDescription>
              </div>
               <Button>
                <PlusCircle className="mr-2" /> Add Expense
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expenses.map(expense => (
                    <TableRow key={expense.id}>
                      <TableCell className="font-medium">{expense.description}</TableCell>
                      <TableCell className="capitalize">{expense.category}</TableCell>
                      <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">₹{expense.amount.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data-upload">
            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Bulk Upload via CSV</CardTitle>
                        <CardDescription>Upload a CSV file to add multiple inventory items at once.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" asChild>
                            <a href="/inventory-sample.csv" download>
                                <Download className="mr-2"/> Download Sample CSV
                            </a>
                        </Button>
                        <div className="space-y-2">
                             <label htmlFor="csv-upload" className="text-sm font-medium">Upload File</label>
                            <Input id="csv-upload" type="file" accept=".csv" />
                        </div>
                        <Button>
                            <Upload className="mr-2"/> Upload and Process CSV
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                     <CardHeader>
                        <CardTitle>AI-Powered Image Upload</CardTitle>
                        <CardDescription>Upload a picture of your handwritten bill or form to automatically add items.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <Button variant="outline" asChild>
                           <a href="/inventory-form.pdf" target="_blank" download>
                                <Download className="mr-2"/> Download Printable Form
                            </a>
                        </Button>
                        <div className="space-y-2">
                            <label htmlFor="image-upload" className="text-sm font-medium">Upload Image</label>
                            <Input id="image-upload" type="file" accept="image/*" />
                        </div>
                        <Button>
                            <WandSparkles className="mr-2"/> Read Data from Image
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>

      </Tabs>
    </div>
  );
}
